
import logging
import re
from pathlib import Path

import pandas as pd
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.exc import SQLAlchemyError

from app.services.database import engine
from app.services.transform import apply_transformations

router = APIRouter()

logger = logging.getLogger(__name__)

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"


class LoadRequest(BaseModel):

    table_name: str = Field(
        default="dataset",
        min_length=1,
        max_length=128
    )

    operations: list[dict] = Field(
        default_factory=list,
        description="Optional transformations before loading"
    )


@router.post("/{file_id}")
def load_csv_to_database(file_id: str, request: LoadRequest):

    # 1. Validate uploaded file ID
    if not re.fullmatch(r"[a-fA-F0-9-]{36}", file_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid file ID"
        )

    file_path = UPLOAD_DIR / f"{file_id}.csv"

    # 2. Check whether the CSV exists
    if not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="Uploaded CSV file not found"
        )

    # 3. Validate SQLite table name
    if not re.fullmatch(
        r"[A-Za-z_][A-Za-z0-9_]*",
        request.table_name
    ):
        raise HTTPException(
            status_code=400,
            detail="Invalid table name. Use letters, numbers and underscores. The name must start with a letter or underscore."
        )

    try:

        # 4. Read CSV dataset
        df = pd.read_csv(file_path)

        if df.empty:
            raise HTTPException(
                status_code=400,
                detail="CSV file contains no data rows"
            )

        # 5. Initialize validation report
        validation_report = []

        # 6. Apply optional transformations
        if request.operations:

            df = apply_transformations(
                df.copy(),
                request.operations,
                validation_report
            )

        # 7. Check transformed dataset
        if len(df.columns) == 0:
            raise HTTPException(
                status_code=400,
                detail="Cannot load a dataset without columns"
            )

        # 8. Load transformed data into SQLite
        df.to_sql(
            name=request.table_name,
            con=engine,
            if_exists="replace",
            index=False
        )

        # 9. Prepare response
        total_invalid_values = sum(
            item["invalid_count"]
            for item in validation_report
        )

        return {
            "message": "Data loaded successfully",
            "table_name": request.table_name,
            "rows_loaded": len(df),
            "columns_count": len(df.columns),
            "columns": [
                str(column)
                for column in df.columns
            ],
            "validation_report": validation_report,
            "total_invalid_values": total_invalid_values,
            "validation_status": (
                "Issues found"
                if validation_report
                else "Valid"
            )
        }

    except HTTPException:
        raise

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

    except pd.errors.EmptyDataError:
        raise HTTPException(
            status_code=400,
            detail="CSV file is empty or contains no readable columns"
        )

    except pd.errors.ParserError:
        raise HTTPException(
            status_code=400,
            detail="Unable to parse CSV file"
        )

    except SQLAlchemyError:

        logger.exception(
            "Database error while loading file %s into table %s",
            file_id,
            request.table_name
        )

        raise HTTPException(
            status_code=500,
            detail="Database error occurred while loading the dataset"
        )

    except Exception:

        logger.exception(
            "Unexpected error while loading file %s",
            file_id
        )

        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred while loading the dataset"
        )
