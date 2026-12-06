
import logging
import re
from pathlib import Path

import pandas as pd
from fastapi import APIRouter, HTTPException

from app.services.quality import check_data_quality

router = APIRouter()

logger = logging.getLogger(__name__)

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"


@router.get("/{file_id}")
def get_data_quality(file_id: str):

    # Validate uploaded file ID
    if not re.fullmatch(r"[a-fA-F0-9-]{36}", file_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid file ID"
        )

    file_path = UPLOAD_DIR / f"{file_id}.csv"

    # Check whether the file exists
    if not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="Uploaded CSV file not found"
        )

    try:
        # Read CSV dataset
        df = pd.read_csv(file_path)

        if df.empty:
            raise HTTPException(
                status_code=400,
                detail="CSV file contains no data rows"
            )

        # Run data quality checks
        result = check_data_quality(df)

        return result

    except HTTPException:
        raise

    except pd.errors.EmptyDataError:
        raise HTTPException(
            status_code=400,
            detail="CSV file is empty or contains no readable columns"
        )

    except pd.errors.ParserError:
        raise HTTPException(
            status_code=400,
            detail="Unable to parse CSV file. Please check its format."
        )

    except Exception:
        logger.exception(
            "Unexpected error while checking data quality for file %s",
            file_id
        )

        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred during data quality analysis"
        )
