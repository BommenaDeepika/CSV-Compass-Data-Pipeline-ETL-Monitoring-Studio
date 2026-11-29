// Application default settings

export const DEFAULT_SETTINGS = {
  applicationName: "CSV Compass",
  workspaceName: "Admin Workspace",
  timezone: "Asia/Kolkata"
};

// Default ETL transformation configuration

export const DEFAULT_ETL_CONFIG = {
  removeDuplicates: true,
  handleMissingValues: true,
  missingValueStrategy: "drop",
  validateDataTypes: false,
  trimWhitespace: true
};

// LocalStorage keys

export const STORAGE_KEYS = {
  SETTINGS: "csvCompassSettings",
  ETL_CONFIG: "csvCompassETLConfig"
};

// API configuration

export const API_CONFIG = {
  BASE_URL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:8000",

  TIMEOUT: 30000
};

// CSV upload configuration

export const UPLOAD_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024,
  ALLOWED_EXTENSION: ".csv"
};