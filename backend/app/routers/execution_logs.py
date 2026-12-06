
import json
import logging

from fastapi import APIRouter, HTTPException
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError

from app.services.database import engine, execution_logs_table

router = APIRouter()

logger = logging.getLogger(__name__)


def parse_logs(logs):

    if not logs:
        return []

    if isinstance(logs, list):
        return logs

    try:
        parsed_logs = json.loads(logs)

        if isinstance(parsed_logs, list):
            return parsed_logs

        return [parsed_logs]

    except (json.JSONDecodeError, TypeError):
        logger.warning("Unable to parse execution logs")
        return []


# 1. Get complete execution history
@router.get("/")
def get_execution_history():

    try:
        with engine.connect() as connection:

            result = connection.execute(
                select(execution_logs_table).order_by(
                    execution_logs_table.c.start_time.desc()
                )
            )

            records = result.mappings().all()

        history = []

        for record in records:

            item = dict(record)

            # Convert JSON logs into a Python list
            item["logs"] = parse_logs(item.get("logs"))

            # Parse stored stage timings
            if item.get("stage_timings"):

                try:
                    item["stage_timings"] = json.loads(
                        item["stage_timings"]
                    )
                except (json.JSONDecodeError, TypeError):
                    item["stage_timings"] = {}

            else:
                item["stage_timings"] = {}

            # Parse validation report
            if item.get("validation_report"):

                try:
                    item["validation_report"] = json.loads(
                        item["validation_report"]
                    )
                except (json.JSONDecodeError, TypeError):
                    item["validation_report"] = []

            else:
                item["validation_report"] = []

            history.append(item)

        return {
            "total_executions": len(history),
            "history": history
        }

    except SQLAlchemyError:

        logger.exception("Database error while retrieving execution history")

        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve execution history"
        )


# 2. Get execution details by ID
@router.get("/{execution_id}")
def get_execution_by_id(execution_id: str):

    try:
        with engine.connect() as connection:

            result = connection.execute(
                select(execution_logs_table).where(
                    execution_logs_table.c.execution_id == execution_id
                )
            )

            record = result.mappings().first()

        if not record:
            raise HTTPException(
                status_code=404,
                detail="Execution not found"
            )

        item = dict(record)

        # Parse logs
        item["logs"] = parse_logs(item.get("logs"))

        # Parse stage timings
        if item.get("stage_timings"):

            try:
                item["stage_timings"] = json.loads(
                    item["stage_timings"]
                )
            except (json.JSONDecodeError, TypeError):
                item["stage_timings"] = {}

        else:
            item["stage_timings"] = {}

        # Parse validation report
        if item.get("validation_report"):

            try:
                item["validation_report"] = json.loads(
                    item["validation_report"]
                )
            except (json.JSONDecodeError, TypeError):
                item["validation_report"] = []

        else:
            item["validation_report"] = []

        return item

    except HTTPException:
        raise

    except SQLAlchemyError:

        logger.exception(
            "Database error while retrieving execution %s",
            execution_id
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve execution details"
        )
