import DataTable from "./DataTable";
import { ClipboardList } from "lucide-react";

function ValidationIssues({ issues = [] }) {

  const columns = [
    {
      key: "issue",
      label: "Issue Type"
    },
    {
      key: "count",
      label: "Affected Records"
    },
    {
      key: "severity",
      label: "Severity",
      render: (value) => (
        <span
          className={`px-3 py-1 rounded-full
          text-xs font-medium ${
            value === "High"
              ? "bg-red-100 text-red-700"
              : value === "Medium"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {value}
        </span>
      )
    },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <span
          className={`font-medium ${
            value === "Rejected"
              ? "text-red-600"
              : "text-green-600"
          }`}
        >
          {value}
        </span>
      )
    }
  ];

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center gap-2">

        <ClipboardList
          size={22}
          className="text-teal-600"
        />

        <h2 className="text-lg font-semibold text-slate-800">
          Validation Issues
        </h2>

      </div>

      <p className="mt-2 text-sm text-slate-500">
        Summary of data quality issues detected
        during processing.
      </p>

      <div className="mt-5">

        <DataTable
          columns={columns}
          data={issues}
        />

      </div>

    </div>
  );
}

export default ValidationIssues;