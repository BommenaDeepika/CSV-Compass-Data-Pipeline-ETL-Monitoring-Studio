
import re
import logging

from pathlib import Path

import pandas as pd

from fastapi import APIRouter, HTTPException

from app.services.profiling import profile_dataframe

router = APIRouter()

# --------------------------------------------------
# CONFIGURATION
# --------------------------------------------------

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"

logger = logging.getLogger(__name__)


# --------------------------------------------------
# DATA PROFILING API
# --------------------------------------------------

@router.get("/{file_id}")
def get_data_profile(file_id: str):

    # Validate UUID-style file ID
    if not re.fullmatch(
        r"[0-9a-fA-F]{8}-"
        r"[0-9a-fA-F]{4}-"
        r"[0-9a-fA-F]{4}-"
        r"[0-9a-fA-F]{4}-"
        r"[0-9a-fA-F]{12}",
        file_id
    ):
        raise HTTPException(
            status_code=400,
            detail="Invalid file ID"
        )

    file_path = UPLOAD_DIR / f"{file_id}.csv"

    # Check file existence
    if not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="Uploaded CSV file not found"
        )

    try:

        # Read CSV
        df = pd.read_csv(file_path)

        # Check for empty dataset
        if df.empty:
            raise HTTPException(
                status_code=400,
                detail="CSV file contains no data rows"
            )

        # Generate data profile
        profile = profile_dataframe(df)

        return profile

    except HTTPException:
        raise

    except pd.errors.EmptyDataError:
        raise HTTPException(
            status_code=400,
            detail="CSV file does not contain readable data"
        )

    except pd.errors.ParserError:
        raise HTTPException(
            status_code=400,
            detail="Invalid CSV format"
        )

    except Exception:

        logger.exception(
            "Data profiling failed for file ID: %s",
            file_id
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to generate data profile"
        )
