
import os
from pathlib import Path

from sqlalchemy import (
    create_engine,
    MetaData,
    Table,
    Column,
    String,
    Text,
    inspect,
    text,
)

# --------------------------------------------------
# DATABASE CONFIGURATION
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parents[2]

DATABASE_PATH = BASE_DIR / "csv_compass.db"

# PostgreSQL in production, SQLite locally
DATABASE_URL = os.getenv("DATABASE_URL")

if DATABASE_URL:
    # Normalize Render PostgreSQL URLs for psycopg 3
    if DATABASE_URL.startswith("postgres://"):
        DATABASE_URL = DATABASE_URL.replace(
            "postgres://",
            "postgresql+psycopg://",
            1
        )
    elif DATABASE_URL.startswith("postgresql://"):
        DATABASE_URL = DATABASE_URL.replace(
            "postgresql://",
            "postgresql+psycopg://",
            1
        )

    print("Using PostgreSQL database")

else:
    DATABASE_URL = f"sqlite:///{DATABASE_PATH}"
    print("Using local SQLite database")


# --------------------------------------------------
# CREATE DATABASE ENGINE
# --------------------------------------------------

engine_options = {
    "pool_pre_ping": True,
}

if DATABASE_URL.startswith("sqlite"):
    engine_options["connect_args"] = {
        "check_same_thread": False
    }

engine = create_engine(
    DATABASE_URL,
    **engine_options
)

metadata = MetaData()


# --------------------------------------------------
# EXECUTION HISTORY TABLE
# --------------------------------------------------

execution_logs_table = Table(
    "execution_logs",
    metadata,

    Column("execution_id", String, primary_key=True),
    Column("file_id", String),
    Column("status", String),
    Column("start_time", String),
    Column("end_time", String),
    Column("table_name", String),
    Column("rows_extracted", String),
    Column("rows_loaded", String),
    Column("quality_status", String),
    Column("logs", Text),

    Column("stage_timings", Text),
    Column("total_execution_time", String),
    Column("validation_report", Text),
)


# --------------------------------------------------
# CREATE TABLES
# --------------------------------------------------

metadata.create_all(engine)


# --------------------------------------------------
# SAFE EXECUTION LOG MIGRATION
# --------------------------------------------------

def migrate_execution_logs():

    inspector = inspect(engine)

    existing_columns = {
        column["name"]
        for column in inspector.get_columns("execution_logs")
    }

    migrations = {
        "stage_timings": "TEXT",
        "total_execution_time": "TEXT",
        "validation_report": "TEXT",
    }

    with engine.begin() as connection:

        for column_name, column_type in migrations.items():

            if column_name not in existing_columns:

                connection.execute(
                    text(
                        f"ALTER TABLE execution_logs "
                        f"ADD COLUMN {column_name} {column_type}"
                    )
                )

                print(f"Added database column: {column_name}")


migrate_execution_logs()


# --------------------------------------------------
# DATABASE INITIALIZATION COMPLETE
# --------------------------------------------------

print("CSV Compass database initialized successfully.")

if DATABASE_URL.startswith("sqlite"):
    print(f"Database location: {DATABASE_PATH}")
else:
    print("PostgreSQL connection configured successfully.")
