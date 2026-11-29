import { useState, useRef, useEffect } from "react";

import {
  CloudUpload,
  FolderOpen,
  FileSpreadsheet,
  X,
  Upload,
  LoaderCircle,
  CircleCheck
} from "lucide-react";

import ErrorMessage from "./ErrorMessage";
import { UPLOAD_CONFIG } from "../config/appConfig";

function UploadArea({ onUploadSuccess }) {

  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);

  const inputRef = useRef(null);
  const timerRef = useRef(null);

  const maxFileSizeMB =
    UPLOAD_CONFIG.MAX_FILE_SIZE / (1024 * 1024);

  // Clean up timer when leaving the page

  useEffect(() => {

    return () => clearInterval(timerRef.current);

  }, []);

  // Validate selected file

  function processFile(file) {

    if (!file || uploading) return;

    setError("");
    setSuccess(false);
    setProgress(0);
    setSelectedFile(null);

    if (
      !file.name.toLowerCase().endsWith(
        UPLOAD_CONFIG.ALLOWED_EXTENSION
      )
    ) {

      setError("Please select a valid CSV file.");
      return;

    }

    if (file.size === 0) {

      setError("The selected file is empty.");
      return;

    }

    if (file.size > UPLOAD_CONFIG.MAX_FILE_SIZE) {

      setError(
        `File size must not exceed ${maxFileSizeMB} MB.`
      );

      return;

    }

    setSelectedFile(file);

  }

  // File selection

  function handleFileChange(event) {

    processFile(event.target.files[0]);

    event.target.value = "";

  }

  // Drag and drop

  function handleDragOver(event) {

    event.preventDefault();

    if (!uploading) {
      setIsDragging(true);
    }

  }

  function handleDragLeave(event) {

    event.preventDefault();
    setIsDragging(false);

  }

  function handleDrop(event) {

    event.preventDefault();
    setIsDragging(false);

    if (uploading) return;

    const files = event.dataTransfer.files;

    if (files.length > 1) {

      setError("Please upload one CSV file at a time.");
      return;

    }

    processFile(files[0]);

  }

  // Remove selected file

  function handleRemoveFile() {

    if (uploading) return;

    setSelectedFile(null);
    setError("");
    setSuccess(false);
    setProgress(0);

  }

  // Simulated file upload

  function handleUpload() {

    if (!selectedFile || uploading) return;

    setUploading(true);
    setProgress(0);
    setError("");
    setSuccess(false);

    const formData = new FormData();

    formData.append("file", selectedFile);

    console.log("Selected file:", formData.get("file"));

    let currentProgress = 0;

    timerRef.current = setInterval(() => {

      currentProgress += 10;

      setProgress(currentProgress);

      if (currentProgress >= 100) {

        clearInterval(timerRef.current);

        setUploading(false);
        setSuccess(true);

        onUploadSuccess?.(selectedFile);

      }

    }, 200);

  }

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <h2 className="text-lg font-semibold text-slate-800">
        Upload Dataset
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Upload CSV files for ETL processing.
      </p>

      {/* Drag and Drop Area */}

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`mt-6 border-2 border-dashed
        rounded-xl p-6 sm:p-10 text-center
        transition ${
          isDragging
            ? "border-teal-500 bg-teal-50"
            : "border-slate-300 bg-slate-50"
        }`}
      >

        <CloudUpload
          size={48}
          className="mx-auto text-teal-600"
        />

        <h3 className="mt-4 font-medium text-slate-700">
          Drag and drop your CSV file here
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          or browse files from your device
        </p>

        <input
          ref={inputRef}
          type="file"
          accept={UPLOAD_CONFIG.ALLOWED_EXTENSION}
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="mt-4 inline-flex items-center
          gap-2 bg-white border border-slate-300
          px-4 py-2 rounded-lg text-sm font-medium
          hover:bg-slate-100 disabled:opacity-50"
        >

          <FolderOpen size={18} />

          Browse Files

        </button>

        <p className="mt-4 text-xs text-slate-500">
          Supported format: CSV | Maximum size: {maxFileSizeMB} MB
        </p>

      </div>

      {/* Error Message */}

      {error && (

        <div className="mt-4">
          <ErrorMessage message={error} />
        </div>

      )}

      {/* Selected File */}

      {selectedFile && (

        <div className="mt-5 flex items-center
        justify-between gap-3 border border-slate-200
        rounded-lg p-4">

          <div className="flex items-center gap-3 min-w-0">

            <FileSpreadsheet
              size={26}
              className="text-teal-600 shrink-0"
            />

            <div className="min-w-0">

              <p className="font-medium text-slate-700 truncate">
                {selectedFile.name}
              </p>

              <p className="text-xs text-slate-500">
                {selectedFile.size} bytes
              </p>

            </div>

          </div>

          <button
            type="button"
            onClick={handleRemoveFile}
            disabled={uploading}
            aria-label="Remove selected file"
            className="text-slate-500 hover:text-red-600
            disabled:opacity-50"
          >

            <X size={20} />

          </button>

        </div>

      )}

      {/* Upload Progress */}

      {uploading && (

        <div className="mt-5">

          <div className="flex justify-between
          text-sm text-slate-600">

            <span>Uploading...</span>

            <span>{progress}%</span>

          </div>

          <div className="mt-2 bg-slate-200
          h-2 rounded-full">

            <div
              className="bg-teal-600 h-2
              rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />

          </div>

        </div>

      )}

      {/* Success Message */}

      {success && (

        <div className="mt-4 flex items-center
        gap-2 text-green-700 bg-green-50
        rounded-lg p-3 text-sm">

          <CircleCheck size={20} />

          Demo upload completed successfully!

        </div>

      )}

      {/* Upload Button */}

      <button
        type="button"
        onClick={handleUpload}
        disabled={!selectedFile || uploading || success}
        className="mt-5 flex items-center justify-center
        gap-2 bg-teal-600 hover:bg-teal-700
        text-white px-5 py-3 rounded-lg
        font-medium disabled:opacity-50
        disabled:cursor-not-allowed"
      >

        {uploading ? (

          <LoaderCircle
            size={20}
            className="animate-spin"
          />

        ) : (

          <Upload size={20} />

        )}

        {uploading ? "Uploading..." : "Upload Dataset"}

      </button>

      <p className="mt-3 text-xs text-slate-500">
        Demo mode — files are not sent to the backend.
      </p>

    </div>
  );
}

export default UploadArea;