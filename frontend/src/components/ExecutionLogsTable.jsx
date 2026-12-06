
import { useState } from "react";
import {
  History,
  ChevronDown,
  ChevronUp,
  Clock,
  Database,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Timer
} from "lucide-react";

import { formatDateTime } from "../utils/dateFormatter";

function ExecutionLogsTable({ logs = [] }) {
  const [expandedId, setExpandedId] = useState(null);

  // Format duration in seconds
  function formatDuration(value) {
    const seconds = Number(value || 0);

    if (!Number.isFinite(seconds)) return "—";

    return `${seconds.toFixed(4)} sec`;
  }

  // Get failure information from logs
  function getFailureInfo(log) {
    if (log.failureDetails) {
      return log.failureDetails;
    }

    const messages = Array.isArray(log.logs) ? log.logs : [];

    const stageMessage = messages.find((item) =>
      String(item).includes("FAILURE STAGE:")
    );

    const errorMessage = messages.find((item) =>
      String(item).includes("ERROR DETAILS:")
    );

    return {
      stage: stageMessage
        ? stageMessage.replace("FAILURE STAGE:", "").trim()
        : "Unknown",
      error: errorMessage
        ? errorMessage.replace("ERROR DETAILS:", "").trim()
        : "No error details available"
    };
  }

  // Toggle execution details
  function toggleDetails(id) {
    setExpandedId((previousId) =>
      previousId === id ? null : id
    );
  }

  const timingStages = [
    { key: "extract", label: "Extract" },
    { key: "transform", label: "Transform" },
    { key: "data_quality", label: "Data Quality" },
    { key: "load", label: "Load" }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History size={22} className="text-teal-600" />

          <h2 className="text-lg font-semibold text-slate-800">
            Pipeline Execution History
          </h2>
        </div>

        <span className="text-sm text-slate-500">
          {logs.length} Executions
        </span>
      </div>

      <p className="mt-2 text-sm text-slate-500">
        Monitor previous and ongoing pipeline executions.
        Expand a record to inspect its execution details.
      </p>

      {/* Execution Table */}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[850px] text-sm text-left">

          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-semibold">Run ID</th>
              <th className="px-4 py-3 font-semibold">Dataset</th>
              <th className="px-4 py-3 font-semibold">Started At</th>
              <th className="px-4 py-3 font-semibold">Duration</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Message</th>
              <th className="px-4 py-3 font-semibold">Details</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">

            {logs.map((log) => {
              const isExpanded = expandedId === log.id;

              const isSuccess = log.status === "Success";
              const isFailed = log.status === "Failed";

              const validationReport = Array.isArray(
                log.validationReport
              )
                ? log.validationReport
                : [];

              const executionLogs = Array.isArray(log.logs)
                ? log.logs
                : [];

              const stageTimings = log.stageTimings || {};

              const failureInfo = getFailureInfo(log);

              return (
                <>
                  {/* Main execution row */}
                  <tr
                    key={log.id}
                    className={`hover:bg-slate-50 transition ${
                      isExpanded ? "bg-slate-50" : ""
                    }`}
                  >
                    <td className="px-4 py-4 font-mono text-xs text-slate-600">
                      {String(log.id || "").slice(0, 8)}...
                    </td>

                    <td className="px-4 py-4 font-medium text-slate-800">
                      {log.dataset}
                    </td>

                    <td className="px-4 py-4 text-slate-600 whitespace-nowrap">
                      {formatDateTime(log.startTime)}
                    </td>

                    <td className="px-4 py-4 text-slate-600 whitespace-nowrap">
                      {log.totalExecutionTime
                        ? formatDuration(log.totalExecutionTime)
                        : log.duration}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          isSuccess
                            ? "bg-green-100 text-green-700"
                            : isFailed
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {log.message}
                    </td>

                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => toggleDetails(log.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition"
                      >
                        {isExpanded ? "Hide" : "View"}

                        {isExpanded ? (
                          <ChevronUp size={15} />
                        ) : (
                          <ChevronDown size={15} />
                        )}
                      </button>
                    </td>
                  </tr>

                  {/* Expanded execution details */}
                  {isExpanded && (
                    <tr key={`${log.id}-details`}>
                      <td colSpan="7" className="bg-slate-50 px-4 py-5">

                        <div className="space-y-5">

                          {/* Execution overview */}
                          <div>
                            <h3 className="flex items-center gap-2 font-semibold text-slate-800">
                              <Database size={18} className="text-teal-600" />
                              Execution Overview
                            </h3>

                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

                              <div className="rounded-lg border border-slate-200 bg-white p-3">
                                <p className="text-xs text-slate-500">
                                  Table Name
                                </p>
                                <p className="mt-1 font-medium text-slate-800 break-all">
                                  {log.tableName || "—"}
                                </p>
                              </div>

                              <div className="rounded-lg border border-slate-200 bg-white p-3">
                                <p className="text-xs text-slate-500">
                                  Rows Extracted
                                </p>
                                <p className="mt-1 font-semibold text-slate-800">
                                  {log.rowsExtracted}
                                </p>
                              </div>

                              <div className="rounded-lg border border-slate-200 bg-white p-3">
                                <p className="text-xs text-slate-500">
                                  Rows Loaded
                                </p>
                                <p className="mt-1 font-semibold text-slate-800">
                                  {log.rowsLoaded}
                                </p>
                              </div>

                              <div className="rounded-lg border border-slate-200 bg-white p-3">
                                <p className="text-xs text-slate-500">
                                  Data Quality
                                </p>
                                <p className="mt-1 font-semibold text-slate-800">
                                  {log.qualityStatus}
                                </p>
                              </div>

                            </div>

                            <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3">
                              <p className="text-xs text-slate-500">
                                Full Execution ID
                              </p>
                              <p className="mt-1 break-all font-mono text-xs text-slate-700">
                                {log.id}
                              </p>
                            </div>
                          </div>

                          {/* Performance breakdown */}
                          <div>
                            <h3 className="flex items-center gap-2 font-semibold text-slate-800">
                              <Timer size={18} className="text-teal-600" />
                              Stage Performance
                            </h3>

                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

                              {timingStages.map((stage) => (
                                <div
                                  key={stage.key}
                                  className="rounded-lg border border-slate-200 bg-white p-3"
                                >
                                  <p className="text-xs text-slate-500">
                                    {stage.label}
                                  </p>

                                  <p className="mt-2 text-lg font-semibold text-slate-800">
                                    {formatDuration(
                                      stageTimings[stage.key]
                                    )}
                                  </p>
                                </div>
                              ))}

                            </div>

                            <div className="mt-3 rounded-lg border border-teal-200 bg-teal-50 p-4">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-teal-800">
                                  Total Pipeline Execution Time
                                </span>

                                <span className="text-lg font-bold text-teal-800">
                                  {log.totalExecutionTime
                                    ? formatDuration(log.totalExecutionTime)
                                    : "Not available"}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Validation report */}
                          <div>
                            <h3 className="flex items-center gap-2 font-semibold text-slate-800">
                              <AlertTriangle
                                size={18}
                                className="text-orange-500"
                              />
                              Column Validation Report
                            </h3>

                            {validationReport.length === 0 ? (
                              <div className="mt-3 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                                <CheckCircle2 size={18} />
                                No column-level validation issues recorded.
                              </div>
                            ) : (
                              <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
                                <table className="w-full min-w-[500px] text-sm">
                                  <thead className="bg-slate-100 text-slate-600">
                                    <tr>
                                      <th className="px-4 py-3 text-left">
                                        Column
                                      </th>
                                      <th className="px-4 py-3 text-left">
                                        Expected Type
                                      </th>
                                      <th className="px-4 py-3 text-left">
                                        Invalid Count
                                      </th>
                                      <th className="px-4 py-3 text-left">
                                        Invalid Values
                                      </th>
                                    </tr>
                                  </thead>

                                  <tbody className="divide-y divide-slate-100">
                                    {validationReport.map((issue, index) => (
                                      <tr key={`${issue.column}-${index}`}>
                                        <td className="px-4 py-3 font-medium text-slate-800">
                                          {issue.column || "—"}
                                        </td>

                                        <td className="px-4 py-3 text-slate-600">
                                          {issue.expected_type || "—"}
                                        </td>

                                        <td className="px-4 py-3 text-red-600 font-medium">
                                          {issue.invalid_count ?? 0}
                                        </td>

                                        <td className="px-4 py-3 text-slate-600">
                                          {Array.isArray(issue.invalid_values)
                                            ? issue.invalid_values.join(", ")
                                            : "—"}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}
                          </div>

                          {/* Failure details */}
                          {isFailed && (
                            <div>
                              <h3 className="flex items-center gap-2 font-semibold text-red-700">
                                <AlertTriangle size={18} />
                                Failure Details
                              </h3>

                              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-4 space-y-2">
                                <p className="text-sm text-red-700">
                                  <strong>Failed Stage:</strong>{" "}
                                  {failureInfo.stage || "Unknown"}
                                </p>

                                <p className="text-sm text-red-700 break-words">
                                  <strong>Error:</strong>{" "}
                                  {failureInfo.error || "No error details available"}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Execution logs */}
                          <div>
                            <h3 className="flex items-center gap-2 font-semibold text-slate-800">
                              <FileText size={18} className="text-teal-600" />
                              Execution Logs
                            </h3>

                            <div className="mt-3 max-h-64 overflow-y-auto rounded-lg bg-slate-900 p-4">
                              {executionLogs.length === 0 ? (
                                <p className="text-sm text-slate-400">
                                  No execution logs available.
                                </p>
                              ) : (
                                <div className="space-y-2">
                                  {executionLogs.map((message, index) => (
                                    <p
                                      key={index}
                                      className="break-words font-mono text-xs leading-5 text-green-300"
                                    >
                                      <span className="mr-2 text-slate-500">
                                        {String(index + 1).padStart(2, "0")}
                                      </span>
                                      {message}
                                    </p>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Execution timestamps */}
                          <div className="flex flex-col sm:flex-row sm:justify-between gap-2 text-xs text-slate-500">
                            <span>
                              Started: {formatDateTime(log.startTime)}
                            </span>

                            <span>
                              Completed: {formatDateTime(log.endTime)}
                            </span>
                          </div>

                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}

            {logs.length === 0 && (
              <tr>
                <td
                  colSpan="7"
                  className="px-4 py-8 text-center text-slate-500"
                >
                  No execution records available.
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>

    </div>
  );
}

export default ExecutionLogsTable;
