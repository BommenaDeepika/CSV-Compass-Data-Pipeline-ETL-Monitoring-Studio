
// ============================================
// CSV COMPASS - APPLICATION CONFIGURATION
// ============================================

// Application default settings
export const DEFAULT_SETTINGS = {
  applicationName: "CSV Compass",
  workspaceName: "Admin Workspace",
  timezone: "Asia/Kolkata"
};


// ============================================
// DEFAULT ETL TRANSFORMATION CONFIGURATION
// ============================================

export const DEFAULT_ETL_CONFIG = {
  removeDuplicates: true,
  handleMissingValues: true,
  missingValueStrategy: "drop",
  validateDataTypes: false,
  trimWhitespace: true
};


// ============================================
// LOCAL STORAGE KEYS
// ============================================

export const STORAGE_KEYS = {
  SETTINGS: "csvCompassSettings",
  ETL_CONFIG: "csvCompassETLConfig"
};


// ============================================
// API CONFIGURATION
// ============================================

export const API_CONFIG = {
  BASE_URL:
    import.meta.env.VITE_API_BASE_URL ||
    "https://csv-compass-data-pipeline-etl-monitoring.onrender.com",

  TIMEOUT: 30000
};


// ============================================
// CSV UPLOAD CONFIGURATION
// ============================================

export const UPLOAD_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10 MB
  ALLOWED_EXTENSION: ".csv",
  ALLOWED_MIME_TYPES: [
    "text/csv",
    "application/vnd.ms-excel",
    "application/csv"
  ]
};


// ============================================
// APPLICATION CONFIGURATION
// ============================================

export const APP_CONFIG = {
  VERSION: "1.0.0",
  ENVIRONMENT: import.meta.env.MODE || "development",
  DEBUG: import.meta.env.DEV
};


// ============================================
// API ENDPOINTS
// ============================================

export const API_ENDPOINTS = {
  UPLOAD: "/api/sources/upload",
  PROFILING: (fileId) => `/api/profiling/${fileId}`,
  QUALITY: (fileId) => `/api/quality/${fileId}`,
  TRANSFORM: (fileId) => `/api/transform/${fileId}`,
  LOAD: (fileId) => `/api/load/${fileId}`
};
