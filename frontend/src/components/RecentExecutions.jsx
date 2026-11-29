import DataTable from "./DataTable";

function RecentExecutions({ data }) {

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
      key: "status",
      label: "Status",
      render: (value) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            value === "Success"
              ? "bg-green-100 text-green-700"
              : value === "Failed"
              ? "bg-red-100 text-red-700"
              : value === "Running"
              ? "bg-blue-100 text-blue-700"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          {value}
        </span>
      )
    },
    {
      key: "duration",
      label: "Duration"
    }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

      <h2 className="text-lg font-semibold text-slate-800">
        Recent Pipeline Executions
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        Monitor your latest pipeline runs
      </p>

      <div className="mt-5">
        <DataTable columns={columns} data={data} />
      </div>

    </div>
  );
}

export default RecentExecutions;