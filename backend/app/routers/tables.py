
import logging

from fastapi import APIRouter, HTTPException
from sqlalchemy import inspect, text
from sqlalchemy.exc import SQLAlchemyError

from app.services.database import engine

router = APIRouter()

logger = logging.getLogger(__name__)


# 1. Get all database tables
@router.get("/")
def get_tables():

    try:
        inspector = inspect(engine)
        tables = inspector.get_table_names()

        table_details = []

        with engine.connect() as connection:

            for table_name in tables:

                columns = inspector.get_columns(table_name)

                # Safely quote table name
                quoted_name = engine.dialect.identifier_preparer.quote(
                    table_name
                )

                result = connection.execute(
                    text(f"SELECT COUNT(*) FROM {quoted_name}")
                )

                row_count = result.scalar_one()

                table_details.append({
                    "name": table_name,
                    "records": row_count,
                    "columns": len(columns),
                    "status": "Loaded"
                })

        return {
            "total_tables": len(table_details),
            "total_records": sum(
                table["records"] for table in table_details
            ),
            "tables": table_details
        }

    except SQLAlchemyError:

        logger.exception("Database error while retrieving tables")

        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve database tables"
        )


# 2. Get table records
@router.get("/{table_name}")
def get_table_data(table_name: str):

    try:
        inspector = inspect(engine)
        tables = inspector.get_table_names()

        if table_name not in tables:
            raise HTTPException(
                status_code=404,
                detail="Table not found"
            )

        columns = inspector.get_columns(table_name)

        if not columns:
            raise HTTPException(
                status_code=400,
                detail="Table does not contain any columns"
            )

        # Safely quote table name
        quoted_name = engine.dialect.identifier_preparer.quote(
            table_name
        )

        with engine.connect() as connection:

            result = connection.execute(
                text(f"SELECT * FROM {quoted_name} LIMIT 100")
            )

            rows = [
                dict(row._mapping)
                for row in result
            ]

        return {
            "table_name": table_name,
            "total_rows_returned": len(rows),
            "data": rows
        }

    except HTTPException:
        raise

    except SQLAlchemyError:

        logger.exception(
            "Database error while retrieving table %s",
            table_name
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve table records"
        )


# 3. Get table schema
@router.get("/{table_name}/schema")
def get_table_schema(table_name: str):

    try:
        inspector = inspect(engine)
        tables = inspector.get_table_names()

        if table_name not in tables:
            raise HTTPException(
                status_code=404,
                detail="Table not found"
            )

        columns = inspector.get_columns(table_name)

        return {
            "table_name": table_name,
            "columns": [
                {
                    "name": column["name"],
                    "type": str(column["type"]),
                    "nullable": column["nullable"]
                }
                for column in columns
            ]
        }

    except HTTPException:
        raise

    except SQLAlchemyError:

        logger.exception(
            "Database error while retrieving schema for %s",
            table_name
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve table schema"
        )
