
import logging
import re
from pathlib import Path

import pandas as pd
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.transform import apply_transformations

router = APIRouter()

logger = logging.getLogger(__name__)

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"


class TransformationRequest(BaseModel):
    operations: list[dict] = Field(
        ...,
        min_length=1,
        description="List of transformation operations"
    )


@router.post("/{file_id}")
def transform_csv(file_id: str, request: TransformationRequest):

    # Validate file ID
    if not re.fullmatch(r"[a-fA-F0-9-]{36}", file_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid file ID"
        )

    file_path = UPLOAD_DIR / f"{file_id}.csv"

    # Check uploaded file
    if not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="Uploaded CSV file not found"
        )

    try:
        # Read original dataset
        df = pd.read_csv(file_path)

        if df.empty:
            raise HTTPException(
                status_code=400,
                detail="CSV file contains no data rows"
            )

        # Apply transformations to a copy
        transformed_df = apply_transformations(
            df.copy(),
            request.operations
        )

        # Prepare response
        return {
            "message": "Transformations applied successfully",
            "rows": len(transformed_df),
            "columns_count": len(transformed_df.columns),
            "columns": list(transformed_df.columns),
            "preview": transformed_df.head(10).to_dict(
                orient="records"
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

    except Exception:
        logger.exception(
            "Unexpected transformation error for file %s",
            file_id
        )

        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred during transformation"
        )
