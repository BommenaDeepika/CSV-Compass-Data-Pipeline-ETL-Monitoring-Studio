import DataTable from "./DataTable";
import { History } from "lucide-react";
import { formatDateTime } from "../utils/dateFormatter";

function ExecutionLogsTable({ logs = [] }) {

  const columns = [
    {
      key: "id",
      label: "Run ID"
    },
    {
      key: "dataset",
      label: "Dataset"
    },
    {
      key: "startTime",
      label: "Started At",
      render: (value) => formatDateTime(value)
    },
    {
      key: "duration",
      label: "Duration"
    },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <span
          className={`px-3 py-1 rounded-full
          text-xs font-medium ${
            value === "Success"
              ? "bg-green-100 text-green-700"
              : value === "Failed"
              ? "bg-red-100 text-red-700"
              : value === "Running"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          {value}
        </span>
      )
    },
    {
      key: "message",
      label: "Message"
    }
  ];

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">

          <History
            size={22}
            className="text-teal-600"
          />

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
      </p>

      <div className="mt-5">

        <DataTable
          columns={columns}
          data={logs}
        />

      </div>

    </div>
  );
}

export default ExecutionLogsTable;