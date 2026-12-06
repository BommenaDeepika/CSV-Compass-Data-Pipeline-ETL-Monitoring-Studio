
import os
import uuid
import json
import time
import re
import logging

from datetime import datetime

import pandas as pd

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.exc import SQLAlchemyError

from app.services.database import engine, execution_logs_table
from app.services.transform import apply_transformations


router = APIRouter()

logger = logging.getLogger(__name__)

UPLOAD_DIR = os.path.abspath(
    os.path.join(
        os.path.dirname(__file__),
        "..",
        "..",
        "uploads"
    )
)


class PipelineRequest(BaseModel):
    table_name: str = Field(default="dataset", max_length=128)
    operations: list[dict] = Field(default_factory=list)


@router.post("/run/{file_id}")
def run_pipeline(file_id: str, request: PipelineRequest):

    execution_id = str(uuid.uuid4())
    start_time = datetime.now().isoformat()
    pipeline_start = time.perf_counter()

    end_time = None
    logs = []

    extracted_rows = 0
    loaded_rows = 0
    missing_values = 0
    duplicate_rows = 0
    quality_status = "Not Checked"

    validation_report = []

    stage_timings = {
        "extract": 0,
        "transform": 0,
        "data_quality": 0,
        "load": 0
    }

    current_stage = "Validation"
    active_stage_start = None

    file_path = None

    try:

        # 1. VALIDATION
        current_stage = "Validation"

        # Validate UUID to prevent unsafe file paths.
        try:
            validated_file_id = str(uuid.UUID(file_id))
        except (ValueError, AttributeError):
            raise ValueError("Invalid file ID")

        # Validate database table name.
        if not re.fullmatch(
            r"[A-Za-z_][A-Za-z0-9_]{0,127}",
            request.table_name
        ):
            raise ValueError("Invalid table name")

        file_path = os.path.join(
            UPLOAD_DIR,
            f"{validated_file_id}.csv"
        )

        logs.append("Pipeline request validation completed")

        # 2. EXTRACT
        current_stage = "Extract"
        active_stage_start = time.perf_counter()

        logs.append("Pipeline started: Extracting CSV data")

        if not os.path.isfile(file_path):
            raise FileNotFoundError("Uploaded CSV file not found")

        df = pd.read_csv(file_path)

        if df.empty:
            raise ValueError("CSV file contains no data rows")

        if len(df.columns) == 0:
            raise ValueError("CSV file contains no columns")

        extracted_rows = len(df)

        stage_timings["extract"] = round(
            time.perf_counter() - active_stage_start, 4
        )
        active_stage_start = None

        logs.append(f"Extracted {extracted_rows} rows successfully")
        logs.append(
            f"Extract stage duration: "
            f"{stage_timings['extract']} seconds"
        )

        # 3. TRANSFORM
        current_stage = "Transform"
        active_stage_start = time.perf_counter()

        logs.append("Applying transformations")

        if request.operations:
            df = apply_transformations(
                df.copy(),
                request.operations,
                validation_report=validation_report
            )

        stage_timings["transform"] = round(
            time.perf_counter() - active_stage_start, 4
        )
        active_stage_start = None

        logs.append("Transformations completed successfully")
        logs.append(
            f"Transform stage duration: "
            f"{stage_timings['transform']} seconds"
        )

        # 4. DATA QUALITY
        current_stage = "Data Quality"
        active_stage_start = time.perf_counter()

        logs.append("Performing data quality checks")

        missing_values = int(df.isnull().sum().sum())
        duplicate_rows = int(df.duplicated().sum())

        quality_status = (
            "Clean"
            if missing_values == 0 and duplicate_rows == 0
            else "Issues Found"
        )

        stage_timings["data_quality"] = round(
            time.perf_counter() - active_stage_start, 4
        )
        active_stage_start = None

        logs.append(f"Quality check completed: {quality_status}")
        logs.append(f"Missing values detected: {missing_values}")
        logs.append(f"Duplicate rows detected: {duplicate_rows}")
        logs.append(
            f"Data Quality stage duration: "
            f"{stage_timings['data_quality']} seconds"
        )

        # DATA TYPE VALIDATION REPORT
        if validation_report:

            logs.append("Data type validation issues detected")

            for issue in validation_report:
                logs.append(
                    f"Column: {issue.get('column')} | "
                    f"Expected Type: {issue.get('expected_type')} | "
                    f"Invalid Count: {issue.get('invalid_count')}"
                )

        else:
            logs.append("No data type validation issues detected")

        # 5. LOAD
        current_stage = "Load"
        active_stage_start = time.perf_counter()

        logs.append("Loading data into SQLite database")

        df.to_sql(
            request.table_name,
            con=engine,
            if_exists="replace",
            index=False
        )

        loaded_rows = len(df)

        stage_timings["load"] = round(
            time.perf_counter() - active_stage_start, 4
        )
        active_stage_start = None

        logs.append(f"Loaded {loaded_rows} rows successfully")
        logs.append(
            f"Load stage duration: "
            f"{stage_timings['load']} seconds"
        )

        # 6. SUCCESS
        current_stage = "Execution History"

        total_execution_time = round(
            time.perf_counter() - pipeline_start, 4
        )

        end_time = datetime.now().isoformat()

        logs.append(
            f"Total execution time: {total_execution_time} seconds"
        )
        logs.append("Pipeline completed successfully")

        execution_record = {
            "execution_id": execution_id,
            "file_id": file_id,
            "status": "Success",
            "start_time": start_time,
            "end_time": end_time,
            "table_name": request.table_name,
            "rows_extracted": str(extracted_rows),
            "rows_loaded": str(loaded_rows),
            "quality_status": quality_status,
            "logs": json.dumps(logs),
            "stage_timings": json.dumps(stage_timings),
            "total_execution_time": str(total_execution_time),
            "validation_report": json.dumps(validation_report)
        }

        with engine.begin() as connection:
            connection.execute(
                execution_logs_table.insert(),
                execution_record
            )

        return {
            "execution_id": execution_id,
            "status": "Success",
            "start_time": start_time,
            "end_time": end_time,
            "table_name": request.table_name,
            "rows_extracted": extracted_rows,
            "rows_loaded": loaded_rows,
            "columns": list(df.columns),

            "quality": {
                "missing_values": missing_values,
                "duplicate_rows": duplicate_rows,
                "status": quality_status
            },

            "validation_report": validation_report,
            "stage_timings": stage_timings,
            "total_execution_time": total_execution_time,
            "logs": logs
        }

    except Exception as e:

        end_time = datetime.now().isoformat()

        # Record elapsed time even when a stage fails.
        if active_stage_start is not None:

            elapsed = round(
                time.perf_counter() - active_stage_start, 4
            )

            stage_key = {
                "Extract": "extract",
                "Transform": "transform",
                "Data Quality": "data_quality",
                "Load": "load"
            }.get(current_stage)

            if stage_key:
                stage_timings[stage_key] = elapsed

        total_execution_time = round(
            time.perf_counter() - pipeline_start, 4
        )

        error_message = str(e)

        failure_details = {
            "stage": current_stage,
            "error": error_message,
            "timestamp": end_time
        }

        logs.append(f"FAILURE STAGE: {current_stage}")
        logs.append(f"ERROR DETAILS: {error_message}")
        logs.append(f"Pipeline failed during {current_stage}")

        logs.append(
            f"Total execution time before failure: "
            f"{total_execution_time} seconds"
        )

        execution_record = {
            "execution_id": execution_id,
            "file_id": file_id,
            "status": "Failed",
            "start_time": start_time,
            "end_time": end_time,
            "table_name": request.table_name,
            "rows_extracted": str(extracted_rows),
            "rows_loaded": str(loaded_rows),
            "quality_status": "Failed",
            "logs": json.dumps(logs),
            "stage_timings": json.dumps(stage_timings),
            "total_execution_time": str(total_execution_time),
            "validation_report": json.dumps(validation_report)
        }

        # Attempt to save failed execution history.
        try:
            with engine.begin() as connection:
                connection.execute(
                    execution_logs_table.insert(),
                    execution_record
                )

        except Exception:
            logger.exception(
                "Could not save failed execution history: %s",
                execution_id
            )

        # Return meaningful HTTP status codes.
        if isinstance(e, FileNotFoundError):
            status_code = 404

        elif isinstance(
            e,
            (
                ValueError,
                pd.errors.EmptyDataError,
                pd.errors.ParserError
            )
        ):
            status_code = 400

        elif isinstance(e, SQLAlchemyError):
            status_code = 500

        else:
            status_code = 500
            logger.exception(
                "Unexpected pipeline error: %s",
                execution_id
            )

        raise HTTPException(
            status_code=status_code,
            detail={
                "execution_id": execution_id,
                "status": "Failed",
                "failure_details": failure_details,
                "stage_timings": stage_timings,
                "total_execution_time": total_execution_time,
                "logs": logs,
                "error": error_message
            }
        )
