import { useState } from "react";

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

function ExecutionLogs() {

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const logs = [
    {
      id: "RUN-001",
      dataset: "sales.csv",
      startTime: "2026-11-29T04:30:00Z",
      duration: "3s",
      status: "Success",
      message: "Pipeline completed successfully"
    },
    {
      id: "RUN-002",
      dataset: "customers.csv",
      startTime: "2026-11-29T04:45:00Z",
      duration: "5s",
      status: "Success",
      message: "Data loaded successfully"
    },
    {
      id: "RUN-003",
      dataset: "orders.csv",
      startTime: "2026-11-29T05:30:00Z",
      duration: "2s",
      status: "Failed",
      message: "Invalid CSV format"
    },
    {
      id: "RUN-004",
      dataset: "products.csv",
      startTime: "2026-11-29T06:00:00Z",
      duration: "4s",
      status: "Success",
      message: "Pipeline completed successfully"
    },
    {
      id: "RUN-005",
      dataset: "sales.csv",
      startTime: "2026-11-29T06:30:00Z",
      duration: "—",
      status: "Running",
      message: "Processing dataset"
    }
  ];

  // Execution Statistics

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

  // Search and Status Filtering

  const query = searchTerm.trim().toLowerCase();

  const filteredLogs = logs.filter((log) => {

    const matchesSearch =
      log.id.toLowerCase().includes(query) ||
      log.dataset.toLowerCase().includes(query);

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
        Demo execution history
      </p>

      {/* Execution Statistics */}

      <div className="mt-6 grid grid-cols-1
      sm:grid-cols-2 xl:grid-cols-4 gap-4">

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

      <div className="mt-6 flex flex-col
      sm:flex-row sm:items-center
      sm:justify-between gap-4">

        <LogSearch
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <StatusFilter
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
        />

      </div>

      {/* Results Count */}

      <p className="mt-3 text-sm text-slate-500">
        Showing {filteredLogs.length} of {logs.length} executions
      </p>

      {/* Execution History */}

      <div className="mt-4">
        <ExecutionLogsTable logs={filteredLogs} />
      </div>

    </div>
  );
}

export default ExecutionLogs;