
# CSV Compass – Data Pipeline & ETL Monitoring Studio

A collaborative full-stack ETL data processing and monitoring platform that simplifies CSV ingestion, data profiling, quality validation, transformation, database loading, and pipeline execution monitoring through an interactive dashboard.

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-Programming-F7DF1E?logo=javascript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi)
![Python](https://img.shields.io/badge/Python-Programming-3776AB?logo=python)
![Pandas](https://img.shields.io/badge/Pandas-ETL-150458?logo=pandas)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql)
![GitHub](https://img.shields.io/badge/GitHub-Version_Control-181717?logo=github)

---

## 🚀 Live Application

| Service | Link |
|---|---|
| 🌐 Live Demo | [Launch CSV Compass](https://csv-compass-data-pipeline-etl-monit.vercel.app) |
| 💻 GitHub Repository | [View Source Code](https://github.com/BommenaDeepika/CSV-Compass-Data-Pipeline-ETL-Monitoring-Studio) |
| ⚙️ Shared Backend API | [Backend API](https://csv-compass-data-pipeline-etl-monitoring.onrender.com) |
| 🟢 API Health | [Check Health Status](https://csv-compass-data-pipeline-etl-monitoring.onrender.com/health) |
| 📚 API Documentation | [Swagger UI](https://csv-compass-data-pipeline-etl-monitoring.onrender.com/docs) |

---

## 📌 Project Overview

CSV Compass is a web-based ETL monitoring studio designed to manage the complete data processing lifecycle.

The platform enables users to upload CSV datasets, inspect data structures, identify data quality issues, apply transformations, load processed records into database tables, and monitor pipeline execution through centralized analytics.

The application provides a responsive dashboard that simplifies data management and helps users monitor ETL processing activities and execution performance.

---

## ✨ Key Features

### 1. Overview Dashboard

- Centralized ETL monitoring dashboard
- Pipeline execution statistics
- Data processing insights
- Interactive charts and visualizations
- Execution performance monitoring

### 2. Data Sources

- CSV dataset upload
- Client-side file validation
- Dataset management
- Data preview and inspection

### 3. Data Profiling

- Dataset structure analysis
- Column-level profiling
- Statistical insights
- Data inspection

### 4. Data Quality

- Data validation
- Missing value identification
- Data quality assessment
- Quality issue monitoring

### 5. ETL Pipeline

- Configurable data transformations
- Data cleaning and processing
- Transformation workflow
- Pipeline execution tracking
- Processing results

### 6. Database Tables

- Processed dataset loading
- Database integration
- Stored data inspection
- Table-level record visibility

### 7. Analytics Dashboard

- Total pipeline executions
- Successful executions
- Failed executions
- Total rows loaded
- Pipeline success rate
- Average execution time
- Execution trends

### 8. Execution Logs

- Pipeline execution history
- Execution status monitoring
- Processing information
- Successful and failed run tracking

### 9. Settings

- Application configuration
- Workspace preferences
- ETL configuration preferences
- Backend connection configuration

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Styling | Tailwind CSS |
| Data Visualization | Recharts |
| Routing | React Router DOM |
| HTTP Client | Axios |
| Icons | Lucide React |
| Build Tool | Vite |
| Backend | Python, FastAPI |
| Data Processing | Pandas |
| Database | PostgreSQL with SQLite fallback |
| ORM | SQLAlchemy |
| API Communication | REST APIs |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git, GitHub |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios API Services]
    C --> D[FastAPI Backend]
    D --> E[Python Pandas ETL Engine]
    E --> F[PostgreSQL / SQLite]
    F --> D
    D --> C
    C --> B
```

The application separates frontend presentation, backend API services, data processing, and database operations into modular components.

### Frontend Layer

Provides the user interface for dataset management, pipeline configuration, data visualization, analytics, and execution monitoring.

### Backend Layer

Handles REST API requests, data processing, validation, transformation, and database operations.

### ETL Processing Layer

Processes CSV datasets using Python and Pandas through extraction, transformation, and loading operations.

### Database Layer

Stores processed datasets and application records using PostgreSQL with SQLite fallback support.

---

## 🔄 ETL Workflow

```mermaid
flowchart LR
    A[Upload CSV] --> B[Data Extraction]
    B --> C[Data Profiling]
    C --> D[Quality Validation]
    D --> E[Data Transformation]
    E --> F[Database Loading]
    F --> G[Analytics and Monitoring]
```

### Extract

Upload CSV datasets and retrieve the data required for processing.

### Transform

Analyze, validate, clean, and transform datasets according to the configured processing requirements.

### Load

Store processed data in database tables for inspection and further analysis.

### Monitor

Track execution status, processing statistics, pipeline performance, and execution history.

---

## 📁 Project Structure

```text
CSV-Compass-Data-Pipeline-ETL-Monitoring-Studio/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── app/
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

---

## ⚙️ Local Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Python
- Git
- PostgreSQL (optional when using SQLite fallback)

### Step 1: Clone the Repository

```bash
git clone https://github.com/BommenaDeepika/CSV-Compass-Data-Pipeline-ETL-Monitoring-Studio.git
```

Navigate to the project folder:

```bash
cd CSV-Compass-Data-Pipeline-ETL-Monitoring-Studio
```

### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment.

For Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

For macOS or Linux:

```bash
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI backend:

```bash
python -m uvicorn app.main:app --reload
```

Backend URL:

```text
http://localhost:8000
```

Swagger API documentation:

```text
http://localhost:8000/docs
```

### Step 3: Frontend Setup

Open another terminal from the project root.

Navigate to the frontend directory:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory and configure the backend URL:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Start the frontend development server:

```bash
npm run dev
```

Open the URL displayed in the terminal, typically:

```text
http://localhost:5173
```

### Step 4: Production Build

To generate the optimized frontend production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## ☁️ Deployment

| Application Layer | Hosting Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |

The shared application uses environment variables and CORS configuration to support communication between the frontend and backend.

---

## 🎯 Project Objectives

- Simplify CSV-based data processing.
- Provide centralized ETL pipeline monitoring.
- Improve visibility into data quality issues.
- Support configurable data transformations.
- Enable database loading and inspection.
- Present processing statistics through interactive dashboards.
- Maintain a modular and reusable application architecture.

---

## 👩‍💻 Project Contributors

### Bommena Deepika — Frontend Developer

Computer Science and Engineering Graduate

#### Roles and Responsibilities

- Developed a responsive React-based ETL monitoring dashboard.
- Designed and implemented reusable React components.
- Developed interfaces for data sources, ETL pipeline configuration, data quality, database tables, analytics, execution logs, and settings.
- Implemented responsive navigation with a stationary sidebar and navbar.
- Developed CSV file selection and client-side validation functionality.
- Implemented interactive charts using Recharts.
- Developed search and filtering functionality.
- Implemented persistent application settings using localStorage.
- Prepared a modular REST API service layer using Axios.
- Performed frontend linting, production build verification, and UI testing.
- Collaborated on application development using Git and GitHub.

**GitHub:** [BommenaDeepika](https://github.com/BommenaDeepika)

### Rakesh Vynala — Backend Developer & Integration

Computer Science and Engineering Graduate

#### Roles and Responsibilities

- Developed backend REST APIs using Python and FastAPI.
- Implemented ETL processing workflows using Pandas.
- Developed data profiling and validation functionality.
- Implemented data cleaning and transformation operations.
- Developed database operations using SQLAlchemy.
- Configured PostgreSQL support with SQLite fallback.
- Integrated frontend and backend functionality.
- Updated application features and processing workflows.
- Configured application deployment using Vercel and Render.

**GitHub:** [Rakhi1018](https://github.com/Rakhi1018)

---

## 🤝 Collaboration

CSV Compass was developed as a collaborative software development project with separate frontend and backend responsibilities.

The project demonstrates teamwork, modular application architecture, REST API communication, version control, and full-stack application development.

This repository preserves the updated collaborative project and acknowledges the contributions of both developers.

**Original Collaborative Repository:**

https://github.com/Rakhi1018/CSV-Compass-Data-Pipeline-ETL-Monitoring-Studio

---

## 📚 Learning Outcomes

- React component-based architecture
- Responsive dashboard development
- REST API service organization
- Frontend and backend communication
- ETL processing concepts
- Data visualization and monitoring
- Database integration concepts
- Git branching and version control
- Collaborative software development
- Application build and deployment

---

### CSV Compass – Bringing data processing and pipeline monitoring together.
