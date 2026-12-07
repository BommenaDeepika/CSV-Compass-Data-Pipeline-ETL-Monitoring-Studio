
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import (
    dashboard,
    execution_logs,
    load,
    pipeline,
    profiling,
    quality,
    sources,
    tables,
    transform,
)

# Initialize FastAPI application
app = FastAPI(
    title="CSV Compass ETL API",
    description="ETL Pipeline, Data Quality and Monitoring Platform",
    version="1.0.0"
)

# CORS configuration for React frontend
ALLOWED_ORIGINS = [
    # Local development
    "http://localhost:5173",
    "http://127.0.0.1:5173",

    # Current Vercel production domain
    "https://csv-compass-data-pipeline-etl-monit.vercel.app",

    # Other Vercel deployment domains
    "https://csv-compass-data-pipeline-etl-monitoring-studio.vercel.app",
    "https://csv-compass-data-pipeline-etl-monitoring-studio-fr21esod8.vercel.app",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data Sources
app.include_router(
    sources.router,
    prefix="/api/sources",
    tags=["Data Sources"]
)

# Data Profiling
app.include_router(
    profiling.router,
    prefix="/api/profiling",
    tags=["Data Profiling"]
)

# Data Quality
app.include_router(
    quality.router,
    prefix="/api/quality",
    tags=["Data Quality"]
)

# Data Transformation
app.include_router(
    transform.router,
    prefix="/api/transform",
    tags=["Data Transformation"]
)

# Database Loading
app.include_router(
    load.router,
    prefix="/api/load",
    tags=["Database Loading"]
)

# Pipeline Execution
app.include_router(
    pipeline.router,
    prefix="/api/pipeline",
    tags=["Pipeline Execution"]
)

# Execution History
app.include_router(
    execution_logs.router,
    prefix="/api/executions",
    tags=["Execution History"]
)

# Dashboard Analytics
app.include_router(
    dashboard.router,
    prefix="/api/dashboard",
    tags=["Dashboard"]
)

# Database Tables
app.include_router(
    tables.router,
    prefix="/api/tables",
    tags=["Database Tables"]
)

# Root endpoint
@app.get("/")
def home():
    return {
        "message": "CSV Compass Backend is running"
    }

# Health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }