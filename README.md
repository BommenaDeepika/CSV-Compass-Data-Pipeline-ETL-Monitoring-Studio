# CSV Compass – Data Pipeline ETL Monitoring Studio

A full-stack ETL data processing and monitoring platform that simplifies CSV ingestion, data profiling, quality validation, transformation, database loading, and pipeline execution monitoring through an interactive dashboard.

## 🚀 Live Application

- **Frontend:** https://csv-compass-data-pipeline-etl-monitoring-studio.vercel.app
- **Backend API:** https://csv-compass-data-pipeline-etl-monitoring.onrender.com
- **API Health:** https://csv-compass-data-pipeline-etl-monitoring.onrender.com/health
- **GitHub Repository:** https://github.com/Rakhi1018/CSV-Compass-Data-Pipeline-ETL-Monitoring-Studio

## 📌 Project Overview

CSV Compass is a web-based ETL monitoring studio designed to manage the complete data processing lifecycle.

The platform enables users to upload CSV datasets, inspect data structures, identify quality issues, apply transformations, load processed records into database tables, and monitor pipeline execution through centralized analytics.

It provides visibility into data processing activities and execution performance through an interactive dashboard.

## ✨ Key Features

### 1. Data Sources
- CSV dataset upload
- Dataset management
- Data preview and inspection

### 2. Data Profiling
- Dataset structure analysis
- Column-level profiling
- Statistical insights

### 3. Data Quality
- Data validation
- Missing value identification
- Data quality monitoring

### 4. Data Transformation
- Configurable data transformations
- Data cleaning and processing
- Transformation workflow

### 5. Database Loading
- Processed dataset loading
- Database integration
- Stored record management

### 6. Database Tables
- Database table management
- Stored data inspection
- Table-level record visibility

### 7. Pipeline Monitoring
- ETL execution tracking
- Execution status monitoring
- Successful and failed run tracking

### 8. Analytics Dashboard
- Total executions
- Successful executions
- Failed executions
- Total rows loaded
- Pipeline success rate
- Average execution time
- Execution trends

### 9. Execution Logs
- Pipeline execution history
- Execution status
- Processing information

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Python, FastAPI |
| Data Processing | Pandas |
| Database | SQLite |
| ORM | SQLAlchemy |
| API | REST APIs |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

React Frontend → FastAPI REST APIs → ETL Processing Layer → Database

The application separates frontend presentation, backend API services, data processing, and database operations into modular components.

## ⚙️ Local Setup

### Prerequisites

- Python
- Node.js and npm
- Git

### Clone Repository

```bash
git clone https://github.com/Rakhi1018/CSV-Compass-Data-Pipeline-ETL-Monitoring-Studio.git

cd CSV-Compass-Data-Pipeline-ETL-Monitoring-Studio
```

### Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt

python -m uvicorn app.main:app --reload
```

Backend runs at:

`http://localhost:8000`

API documentation:

`http://localhost:8000/docs`

### Frontend Setup

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

`http://localhost:5173`

Configure the frontend API base URL using the Vite environment variable:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## ☁️ Deployment

- Frontend hosted on Vercel.
- Backend hosted on Render.
- Production API communication configured through environment variables and CORS settings.

## 🎯 Project Objective

To provide a centralized platform for CSV-based ETL processing, data quality assessment, database loading, and pipeline execution monitoring.

## 👨‍💻 Developer

**Rakesh Vynala**

Computer Science and Engineering Graduate

GitHub: https://github.com/Rakhi1018

---

*CSV Compass – Bringing data processing and pipeline monitoring together.*
