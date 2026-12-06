
import { useState, useEffect } from "react";

import StatCard from "../components/StatCard";
import ExecutionLogsTable from "../components/ExecutionLogsTable";
import LogSearch from "../components/LogSearch";
import StatusFilter from "../components/StatusFilter";

import {
  Workflow,
  CircleCheck,
  CircleX,
  Clock
} from "lucide-react";

import { getExecutionHistory } from "../services/executionService";

function ExecutionLogs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Safely parse JSON values stored in the database
  function parseJSON(value, fallback = []) {
    if (!value) return fallback;

    if (typeof value === "object") {
      return value;
    }

    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }

  // Calculate execution duration
  function calculateDuration(startTime, endTime) {
    if (!startTime || !endTime) {
      return "—";
    }

    const start = new Date(startTime).getTime();
    const end = new Date(endTime).getTime();

    if (isNaN(start) || isNaN(end)) {
      return "—";
    }

    const seconds = Math.max(0, Math.round((end - start) / 1000));

    if (seconds < 60) {
      return `${seconds}s`;
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}m ${remainingSeconds}s`;
  }

  // Fetch real execution history
  useEffect(() => {
    async function loadExecutionHistory() {
      try {
        setLoading(true);
        setError("");

        const response = await getExecutionHistory();

        const history = response.history || [];

        const formattedLogs = history.map((record) => ({
          id: record.execution_id,
          dataset: record.table_name || record.file_id || "Unknown dataset",
          fileId: record.file_id,
          tableName: record.table_name,
          startTime: record.start_time,
          endTime: record.end_time,

          duration: calculateDuration(
            record.start_time,
            record.end_time
          ),

          totalExecutionTime:
            Number(record.total_execution_time || 0),

          stageTimings: parseJSON(
            record.stage_timings,
            {}
          ),

          validationReport: parseJSON(
            record.validation_report,
            []
          ),

          status: record.status,
          rowsExtracted: Number(record.rows_extracted || 0),
          rowsLoaded: Number(record.rows_loaded || 0),
          qualityStatus: record.quality_status || "N/A",

          message:
            record.status === "Success"
              ? "Pipeline completed successfully"
              : "Pipeline execution failed",

          logs: parseJSON(record.logs, []),

          failureDetails: record.failure_details || null
        }));

        setLogs(formattedLogs);
      } catch (err) {
        setError(
          err.response?.data?.detail ||
            err.message ||
            "Unable to fetch execution history."
        );
      } finally {
        setLoading(false);
      }
    }

    loadExecutionHistory();
  }, []);

  // Execution statistics
  const stats = [
    {
      title: "Total Executions",
      value: logs.length,
      icon: Workflow,
      color: "text-blue-600"
    },
    {
      title: "Successful",
      value: logs.filter(
        (log) => log.status === "Success"
      ).length,
      icon: CircleCheck,
      color: "text-green-600"
    },
    {
      title: "Failed",
      value: logs.filter(
        (log) => log.status === "Failed"
      ).length,
      icon: CircleX,
      color: "text-red-600"
    },
    {
      title: "Running",
      value: logs.filter(
        (log) => log.status === "Running"
      ).length,
      icon: Clock,
      color: "text-yellow-600"
    }
  ];

  // Search and filter
  const query = searchTerm.trim().toLowerCase();

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      String(log.id || "").toLowerCase().includes(query) ||
      String(log.dataset || "").toLowerCase().includes(query) ||
      String(log.fileId || "").toLowerCase().includes(query) ||
      String(log.tableName || "").toLowerCase().includes(query) ||
      String(log.status || "").toLowerCase().includes(query);

    const matchesStatus =
      selectedStatus === "All" ||
      log.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">
        Execution Logs
      </h1>

      <p className="mt-2 text-slate-500">
        Monitor and track ETL pipeline execution history.
      </p>

      <p className="mt-3 text-xs text-slate-500">
        Live execution history from the CSV Compass backend.
      </p>

      {/* Execution Statistics */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
            color={item.color}
          />
        ))}
      </div>

      {/* Search and Filter */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <LogSearch
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <StatusFilter
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
        />
      </div>

      {/* Loading */}
      {loading && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
          Loading execution history...
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {typeof error === "string"
            ? error
            : JSON.stringify(error)}
        </div>
      )}

      {/* Results */}
      {!loading && !error && (
        <>
          <p className="mt-3 text-sm text-slate-500">
            Showing {filteredLogs.length} of {logs.length} executions
          </p>

          <div className="mt-4">
            {logs.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
                No pipeline executions found. Run a pipeline first.
              </div>
            ) : (
              <ExecutionLogsTable logs={filteredLogs} />
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default ExecutionLogs;
