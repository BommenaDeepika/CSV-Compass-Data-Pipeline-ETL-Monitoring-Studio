
import { useState, useEffect } from "react";

import DatasetSelector from "../components/DatasetSelector";
import TransformationConfig from "../components/TransformationConfig";
import PipelineExecution from "../components/PipelineExecution";
import PipelineStatus from "../components/PipelineStatus";
import PipelineStageTimeline from "../components/PipelineStageTimeline";

import {
  DEFAULT_ETL_CONFIG,
  STORAGE_KEYS
} from "../config/appConfig";

import { getStoredData } from "../utils/storage";
import { runPipeline } from "../services/pipelineService";

function Pipeline() {
  const [datasets, setDatasets] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("csvCompassDatasets") || "[]");
    } catch {
      return [];
    }
  });

  const [selectedDataset, setSelectedDataset] = useState("");
  const [status, setStatus] = useState("idle");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const [config, setConfig] = useState(() => ({
    ...DEFAULT_ETL_CONFIG,
    ...getStoredData(STORAGE_KEYS.ETL_CONFIG, {})
  }));

  // Load uploaded datasets
  useEffect(() => {
    const loadDatasets = () => {
      try {
        const storedDatasets = JSON.parse(
          localStorage.getItem("csvCompassDatasets") || "[]"
        );

        setDatasets(storedDatasets);
      } catch {
        setDatasets([]);
      }
    };

    loadDatasets();

    window.addEventListener("storage", loadDatasets);

    return () => {
      window.removeEventListener("storage", loadDatasets);
    };
  }, []);

  // Save transformation configuration
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.ETL_CONFIG,
      JSON.stringify(config)
    );
  }, [config]);

  function handleDatasetChange(value) {
    setSelectedDataset(value);
    setStatus("idle");
    setResults(null);
    setError("");
  }

  function handleConfigChange(key, value) {
    setConfig((previousConfig) => ({
      ...previousConfig,
      [key]: value
    }));

    setStatus("idle");
    setResults(null);
    setError("");
  }

  // Infer column types using numeric percentage
  function inferColumnTypes(dataset) {
    const preview = dataset.preview || [];
    const types = {};

    (dataset.columns || []).forEach((column) => {
      const values = preview
        .map((row) => row[column])
        .filter(
          (value) =>
            value !== null &&
            value !== undefined &&
            String(value).trim() !== ""
        );

      if (values.length === 0) {
        types[column] = "string";
        return;
      }

      const numericValues = values.filter((value) => {
        return (
          typeof value === "number" ||
          (
            !isNaN(Number(String(value).trim())) &&
            String(value).trim() !== ""
          )
        );
      });

      const numericRatio = numericValues.length / values.length;

      // If at least 70% of values are numeric,
      // treat the column as numeric.
      if (numericRatio >= 0.70) {
        types[column] = "numeric";
      } else {
        types[column] = "string";
      }
    });

    return types;
  }

  async function handleRunPipeline() {
    if (!selectedDataset || status === "running") {
      return;
    }

    const dataset = datasets.find(
      (item) => String(item.id) === String(selectedDataset)
    );

    if (!dataset) {
      setError("Selected dataset could not be found.");
      return;
    }

    const operations = [];

    // 1. Remove duplicates
    if (config.removeDuplicates) {
      operations.push({
        action: "remove_duplicates"
      });
    }

    // 2. Handle missing values
    if (config.handleMissingValues) {
      const columns = dataset.columns || [];

      columns.forEach((column) => {
        operations.push({
          action: "fill_missing",
          column: column,
          strategy: config.missingValueStrategy
        });
      });
    }

    // 3. Trim whitespace
    if (config.trimWhitespace) {
      operations.push({
        action: "trim_whitespace"
      });
    }

    // 4. Data type validation
    if (config.validateDataTypes) {
      const inferredTypes = inferColumnTypes(dataset);

      operations.push({
        action: "validate_data_types",
        types: inferredTypes
      });
    }

    setStatus("running");
    setResults(null);
    setError("");

    try {
      const tableName =
        "dataset_" + String(dataset.id).replace(/-/g, "");

      const response = await runPipeline(
        dataset.id,
        tableName,
        operations
      );

      setResults(response);
      setStatus("success");
    } catch (err) {
      setStatus("error");

      const backendError =
        err.response?.data?.detail?.error ||
        err.response?.data?.detail ||
        err.message ||
        "Pipeline execution failed.";

      setError(
        typeof backendError === "string"
          ? backendError
          : JSON.stringify(backendError)
      );

      if (err.response?.data?.detail?.logs) {
        setResults({
          logs: err.response.data.detail.logs,
          stage_timings:
            err.response.data.detail.stage_timings,
          total_execution_time:
            err.response.data.detail.total_execution_time
        });
      }
    }
  }

  // Format validation report values
  function formatInvalidValues(values) {
    if (values === null || values === undefined) {
      return "—";
    }

    if (Array.isArray(values)) {
      if (values.length === 0) {
        return "—";
      }

      return values.map((value) =>
        value === null ? "null" : String(value)
      ).join(", ");
    }

    return String(values);
  }

  // Format execution duration
  function formatDuration(seconds) {
    if (seconds === undefined || seconds === null) {
      return "N/A";
    }

    if (seconds < 1) {
      return `${(seconds * 1000).toFixed(2)} ms`;
    }

    return `${seconds.toFixed(3)} sec`;
  }

  const validationReport = results?.validation_report || [];

  // Find the slowest stage
  const stageTimings = results?.stage_timings || {};

  const slowestStage = Object.entries(stageTimings).length > 0
    ? Object.entries(stageTimings).sort(
        (a, b) => b[1] - a[1]
      )[0]
    : null;

  const stageLabels = {
    extract: "Extract",
    transform: "Transform",
    data_quality: "Data Quality",
    load: "Load"
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">
        ETL Pipeline
      </h1>

      <p className="mt-2 text-slate-500">
        Configure and execute ETL transformations on your uploaded datasets.
      </p>

      <p className="mt-3 text-xs text-slate-500">
        Connected to the CSV Compass backend.
      </p>

      {/* Pipeline Configuration */}
      <fieldset disabled={status === "running"} className="min-w-0">
        <div className="mt-6">
          <DatasetSelector
            datasets={datasets}
            selectedDataset={selectedDataset}
            onDatasetChange={handleDatasetChange}
          />
        </div>

        <div className="mt-6">
          <TransformationConfig
            config={config}
            onConfigChange={handleConfigChange}
          />
        </div>

        <div className="mt-6">
          <PipelineExecution
            selectedDataset={selectedDataset}
            onRun={handleRunPipeline}
          />
        </div>
      </fieldset>

      {/* Pipeline Status */}
      <div className="mt-6">
        <PipelineStatus status={status} />
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Pipeline Stage Timeline */}
      {(status === "success" || status === "error") && results && (
        <PipelineStageTimeline
          logs={results.logs || []}
          status={status}
        />
      )}

      {/* Successful Pipeline Results */}
      {status === "success" && results && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <h2 className="text-lg font-semibold text-slate-800">
            Pipeline Execution Results
          </h2>

          {/* Execution Metrics */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Execution Status
              </p>

              <p className="mt-1 font-semibold text-green-600">
                {results.status}
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Rows Extracted
              </p>

              <p className="mt-1 text-xl font-semibold text-slate-800">
                {results.rows_extracted}
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Rows Loaded
              </p>

              <p className="mt-1 text-xl font-semibold text-slate-800">
                {results.rows_loaded}
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">
                Quality Status
              </p>

              <p className="mt-1 font-semibold text-slate-800">
                {results.quality?.status || "N/A"}
              </p>
            </div>

          </div>

          {/* Pipeline Performance Monitoring */}
          {results.stage_timings && (
            <div className="mt-6 rounded-xl border border-slate-200 p-4">

              <h3 className="text-lg font-semibold text-slate-800">
                Pipeline Performance Monitoring
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Execution time breakdown for each ETL stage.
              </p>

              {/* Stage Duration Cards */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                {[
                  {
                    label: "Extract",
                    key: "extract"
                  },
                  {
                    label: "Transform",
                    key: "transform"
                  },
                  {
                    label: "Data Quality",
                    key: "data_quality"
                  },
                  {
                    label: "Load",
                    key: "load"
                  }
                ].map((stage) => {
                  const duration =
                    results.stage_timings[stage.key] ?? 0;

                  const percentage =
                    results.total_execution_time > 0
                      ? Math.min(
                          (duration /
                            results.total_execution_time) *
                            100,
                          100
                        )
                      : 0;

                  return (
                    <div
                      key={stage.key}
                      className="rounded-lg bg-slate-50 p-4"
                    >
                      <p className="text-sm text-slate-500">
                        {stage.label}
                      </p>

                      <p className="mt-2 text-xl font-semibold text-slate-800">
                        {formatDuration(duration)}
                      </p>

                      {/* Duration Progress Bar */}
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-blue-500 transition-all duration-500"
                          style={{
                            width: `${percentage}%`
                          }}
                        />
                      </div>

                      <p className="mt-2 text-xs text-slate-500">
                        {percentage.toFixed(1)}% of total time
                      </p>
                    </div>
                  );
                })}

              </div>

              {/* Total Execution Time */}
              <div className="mt-5 rounded-lg bg-slate-900 p-4">

                <p className="text-sm text-slate-400">
                  Total Pipeline Execution Time
                </p>

                <p className="mt-2 text-2xl font-bold text-green-400">
                  {formatDuration(
                    results.total_execution_time
                  )}
                </p>

              </div>

              {/* Performance Insight */}
              {slowestStage && (
                <div className="mt-4 rounded-lg bg-amber-50 p-4">

                  <p className="text-sm font-medium text-amber-800">
                    Performance Insight
                  </p>

                  <p className="mt-1 text-sm text-amber-700">
                    <span className="font-semibold">
                      {stageLabels[slowestStage[0]] ||
                        slowestStage[0]}
                    </span>{" "}
                    is the slowest measured stage at{" "}
                    {formatDuration(slowestStage[1])}.
                  </p>

                </div>
              )}

            </div>
          )}

          {/* Data Quality Summary */}
          <div className="mt-5">

            <h3 className="font-medium text-slate-800">
              Data Quality Summary
            </h3>

            <div className="mt-2 space-y-2 text-sm text-slate-600">

              <p>
                Missing Values:{" "}
                <span className="font-semibold">
                  {results.quality?.missing_values ?? 0}
                </span>
              </p>

              <p>
                Duplicate Rows:{" "}
                <span className="font-semibold">
                  {results.quality?.duplicate_rows ?? 0}
                </span>
              </p>

              <p>
                Database Table:{" "}
                <span className="font-semibold">
                  {results.table_name}
                </span>
              </p>

              <p>
                Execution ID:{" "}
                <span className="break-all font-mono text-xs">
                  {results.execution_id}
                </span>
              </p>

            </div>

          </div>

          {/* Column-Level Validation Report */}
          {config.validateDataTypes && (
            <div className="mt-6 rounded-xl border border-slate-200 p-4">

              <div className="flex flex-wrap items-center justify-between gap-3">

                <div>
                  <h3 className="text-lg font-semibold text-slate-800">
                    Data Type Validation Report
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Column-level details of detected data type issues.
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    validationReport.length > 0
                      ? "bg-amber-100 text-amber-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {validationReport.length > 0
                    ? `${validationReport.length} issue(s) detected`
                    : "No validation issues"}
                </span>

              </div>

              {validationReport.length > 0 ? (

                <div className="mt-4 overflow-x-auto">

                  <table className="min-w-full divide-y divide-slate-200 text-sm">

                    <thead className="bg-slate-50">
                      <tr>

                        <th className="px-4 py-3 text-left font-semibold text-slate-600">
                          Column
                        </th>

                        <th className="px-4 py-3 text-left font-semibold text-slate-600">
                          Expected Type
                        </th>

                        <th className="px-4 py-3 text-left font-semibold text-slate-600">
                          Invalid Count
                        </th>

                        <th className="px-4 py-3 text-left font-semibold text-slate-600">
                          Invalid Values
                        </th>

                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-200">

                      {validationReport.map((issue, index) => (
                        <tr
                          key={`${issue.column}-${index}`}
                          className="hover:bg-slate-50"
                        >

                          <td className="px-4 py-3 font-medium text-slate-800">
                            {issue.column || "Unknown"}
                          </td>

                          <td className="px-4 py-3">
                            <span className="rounded bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                              {issue.expected_type || "N/A"}
                            </span>
                          </td>

                          <td className="px-4 py-3">
                            <span className="rounded bg-red-50 px-2 py-1 font-semibold text-red-700">
                              {issue.invalid_count ?? 0}
                            </span>
                          </td>

                          <td className="max-w-xs break-words px-4 py-3 font-mono text-xs text-red-600">
                            {formatInvalidValues(
                              issue.invalid_values
                            )}
                          </td>

                        </tr>
                      ))}

                    </tbody>

                  </table>

                </div>

              ) : (

                <div className="mt-4 rounded-lg bg-green-50 p-4 text-sm text-green-700">

                  <p className="font-medium">
                    All checked columns passed data type validation.
                  </p>

                  <p className="mt-1">
                    No invalid values were reported during data type conversion.
                  </p>

                </div>

              )}

            </div>
          )}

          {/* Execution Logs */}
          {results.logs && (
            <div className="mt-5">

              <h3 className="font-medium text-slate-800">
                Execution Logs
              </h3>

              <div className="mt-3 rounded-lg bg-slate-900 p-4">

                {results.logs.map((log, index) => (
                  <p
                    key={index}
                    className="mb-1 font-mono text-xs text-green-400"
                  >
                    {">"} {log}
                  </p>
                ))}

              </div>

            </div>
          )}

        </div>
      )}
    </div>
  );
}

export default Pipeline;
