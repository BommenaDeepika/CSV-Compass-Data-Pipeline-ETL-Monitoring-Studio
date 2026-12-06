
from pathlib import Path
import os
import uuid
import json
import logging

import pandas as pd

from fastapi import APIRouter, File, HTTPException, UploadFile

router = APIRouter()

# --------------------------------------------------
# CONFIGURATION
# --------------------------------------------------

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

# Maximum upload size: 50 MB
MAX_UPLOAD_SIZE = 50 * 1024 * 1024

CHUNK_SIZE = 1024 * 1024

logger = logging.getLogger(__name__)


# --------------------------------------------------
# CSV UPLOAD API
# --------------------------------------------------

@router.post("/upload")
async def upload_csv(file: UploadFile = File(...)):

    # Validate filename and extension
    filename = file.filename or ""

    if Path(filename).suffix.lower() != ".csv":
        raise HTTPException(
            status_code=400,
            detail="Only CSV files are allowed"
        )

    file_id = str(uuid.uuid4())

    saved_path = UPLOAD_DIR / f"{file_id}.csv"

    total_size = 0

    try:

        # ------------------------------------------
        # 1. SAVE UPLOADED FILE SAFELY
        # ------------------------------------------

        with open(saved_path, "wb") as destination:

            while True:

                chunk = await file.read(CHUNK_SIZE)

                if not chunk:
                    break

                total_size += len(chunk)

                if total_size > MAX_UPLOAD_SIZE:
                    raise HTTPException(
                        status_code=413,
                        detail="File size exceeds the 50 MB limit"
                    )

                destination.write(chunk)

        # ------------------------------------------
        # 2. CHECK EMPTY FILE
        # ------------------------------------------

        if total_size == 0:
            raise HTTPException(
                status_code=400,
                detail="Uploaded CSV file is empty"
            )

        # ------------------------------------------
        # 3. READ AND VALIDATE CSV
        # ------------------------------------------

        df = pd.read_csv(saved_path)

        if len(df.columns) == 0:
            raise HTTPException(
                status_code=400,
                detail="CSV file does not contain any columns"
            )

        # ------------------------------------------
        # 4. GENERATE PREVIEW
        # ------------------------------------------

        preview = json.loads(
            df.head(10).to_json(orient="records")
        )

        # ------------------------------------------
        # 5. RETURN UPLOAD INFORMATION
        # ------------------------------------------

        return {
            "message": "CSV uploaded successfully",
            "file_id": file_id,
            "filename": filename,
            "file_size_bytes": total_size,
            "rows": len(df),
            "columns_count": len(df.columns),
            "columns": list(df.columns),
            "data_types": {
                column: str(dtype)
                for column, dtype in df.dtypes.items()
            },
            "preview": preview
        }

    except HTTPException:
        if saved_path.exists():
            saved_path.unlink()
        raise

    except pd.errors.EmptyDataError:
        if saved_path.exists():
            saved_path.unlink()

        raise HTTPException(
            status_code=400,
            detail="CSV file does not contain readable data"
        )

    except pd.errors.ParserError:
        if saved_path.exists():
            saved_path.unlink()

        raise HTTPException(
            status_code=400,
            detail="Invalid CSV format. Please check the file structure."
        )

    except Exception:
        if saved_path.exists():
            saved_path.unlink()

        logger.exception("CSV upload failed")

        raise HTTPException(
            status_code=400,
            detail="Unable to process CSV file"
        )

    finally:
        await file.close()
