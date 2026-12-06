
from fastapi import APIRouter
from sqlalchemy import select, inspect
from collections import defaultdict
from datetime import datetime
import json

from app.services.database import engine, execution_logs_table

router = APIRouter()


def parse_datetime(value):
    if not value:
        return None

    try:
        return datetime.fromisoformat(
            str(value).replace("Z", "+00:00")
        )
    except (ValueError, TypeError):
        return None


def calculate_duration(start_time, end_time):
    start = parse_datetime(start_time)
    end = parse_datetime(end_time)

    if not start or not end:
        return None

    try:
        duration = (end - start).total_seconds()

        if duration < 0:
            return None

        return round(duration, 2)

    except TypeError:
        try:
            start = start.replace(tzinfo=None)
            end = end.replace(tzinfo=None)

            duration = (end - start).total_seconds()

            if duration < 0:
                return None

            return round(duration, 2)

        except Exception:
            return None


def extract_failure_details(record):
    logs = record["logs"]
    failure_stage = "Unknown"
    error_message = "Unknown error"

    try:
        parsed_logs = json.loads(logs) if logs else []

        if isinstance(parsed_logs, list):

            for log_entry in parsed_logs:

                if log_entry.startswith("FAILURE STAGE:"):
                    failure_stage = log_entry.replace(
                        "FAILURE STAGE:", ""
                    ).strip()

                elif log_entry.startswith("ERROR DETAILS:"):
                    error_message = log_entry.replace(
                        "ERROR DETAILS:", ""
                    ).strip()

    except (json.JSONDecodeError, TypeError):
        pass

    return {
        "failure_stage": failure_stage,
        "error_message": error_message
    }


@router.get("/overview")
def dashboard_overview():

    # Fetch execution history
    with engine.connect() as connection:
        result = connection.execute(
            select(execution_logs_table)
        )
        records = result.mappings().all()

    total_executions = len(records)

    successful_runs = sum(
        1 for record in records
        if record["status"] == "Success"
    )

    failed_runs = sum(
        1 for record in records
        if record["status"] == "Failed"
    )

    failure_rate = (
        round((failed_runs / total_executions) * 100, 2)
        if total_executions > 0
        else 0
    )

    total_rows_loaded = sum(
        int(record["rows_loaded"] or 0)
        for record in records
    )

    # Calculate execution durations
    duration_records = []

    for record in records:

        duration = calculate_duration(
            record["start_time"],
            record["end_time"]
        )

        if duration is not None:

            duration_records.append({
                "execution_id": record["execution_id"],
                "table_name": record["table_name"],
                "status": record["status"],
                "start_time": record["start_time"],
                "duration_seconds": duration
            })

    duration_values = [
        record["duration_seconds"]
        for record in duration_records
    ]

    average_execution_time = (
        round(sum(duration_values) / len(duration_values), 2)
        if duration_values else 0
    )

    fastest_execution = (
        min(
            duration_records,
            key=lambda record: record["duration_seconds"]
        )
        if duration_records else None
    )

    slowest_execution = (
        max(
            duration_records,
            key=lambda record: record["duration_seconds"]
        )
        if duration_records else None
    )

    # Performance trend: latest 10 executions
    performance_trend = sorted(
        duration_records,
        key=lambda record: record["start_time"] or "",
        reverse=True
    )[:10]

    # Recent executions
    recent_executions = sorted(
        records,
        key=lambda record: record["start_time"] or "",
        reverse=True
    )[:5]

    recent = []

    for record in recent_executions:

        duration = calculate_duration(
            record["start_time"],
            record["end_time"]
        )

        recent.append({
            "execution_id": record["execution_id"],
            "status": record["status"],
            "table_name": record["table_name"],
            "rows_loaded": int(record["rows_loaded"] or 0),
            "start_time": record["start_time"],
            "quality_status": record["quality_status"],
            "duration_seconds": duration
        })

    # Failure insights
    failed_records = sorted(
        [
            record for record in records
            if record["status"] == "Failed"
        ],
        key=lambda record: record["start_time"] or "",
        reverse=True
    )

    failure_insights = []

    for record in failed_records[:10]:

        failure_details = extract_failure_details(record)

        failure_insights.append({
            "execution_id": record["execution_id"],
            "table_name": record["table_name"],
            "start_time": record["start_time"],
            "end_time": record["end_time"],
            "failure_stage": failure_details["failure_stage"],
            "error_message": failure_details["error_message"],
            "rows_extracted": int(
                record["rows_extracted"] or 0
            ),
            "rows_loaded": int(
                record["rows_loaded"] or 0
            )
        })

    # Database table statistics
    inspector = inspect(engine)

    database_tables = [
        table_name
        for table_name in inspector.get_table_names()
        if table_name != "execution_logs"
    ]

    total_database_tables = len(database_tables)
    total_stored_records = 0

    with engine.connect() as connection:

        for table_name in database_tables:

            quoted_name = engine.dialect.identifier_preparer.quote(
                table_name
            )

            count_result = connection.exec_driver_sql(
                f"SELECT COUNT(*) FROM {quoted_name}"
            )

            total_stored_records += count_result.scalar() or 0

    # Monthly execution trend
    monthly_stats = defaultdict(lambda: {
        "total": 0,
        "successful": 0,
        "failed": 0
    })

    for record in records:

        start_time = record["start_time"]

        if not start_time:
            continue

        try:

            parsed_date = datetime.fromisoformat(
                str(start_time).replace("Z", "+00:00")
            )

            month_key = parsed_date.strftime("%Y-%m")

            monthly_stats[month_key]["total"] += 1

            if record["status"] == "Success":
                monthly_stats[month_key]["successful"] += 1

            elif record["status"] == "Failed":
                monthly_stats[month_key]["failed"] += 1

        except (ValueError, TypeError):
            continue

    monthly_trend = [
        {
            "month": month,
            "total": values["total"],
            "successful": values["successful"],
            "failed": values["failed"]
        }
        for month, values in sorted(monthly_stats.items())[-6:]
    ]

    return {
        # General analytics
        "total_executions": total_executions,
        "successful_runs": successful_runs,
        "failed_runs": failed_runs,
        "failure_rate": failure_rate,
        "total_rows_loaded": total_rows_loaded,
        "total_database_tables": total_database_tables,
        "total_stored_records": total_stored_records,
        "monthly_trend": monthly_trend,
        "recent_executions": recent,

        # Performance analytics
        "average_execution_time": average_execution_time,
        "fastest_execution": fastest_execution,
        "slowest_execution": slowest_execution,
        "performance_trend": performance_trend,

        # Failure insights
        "failure_insights": failure_insights
    }
