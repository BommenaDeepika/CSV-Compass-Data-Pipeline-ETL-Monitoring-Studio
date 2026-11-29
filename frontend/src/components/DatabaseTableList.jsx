import DataTable from "./DataTable";
import { Database } from "lucide-react";
import { formatDateTime } from "../utils/dateFormatter";

function DatabaseTableList({ tables = [] }) {

  const columns = [
    {
      key: "name",
      label: "Table Name",
      render: (value) => (
        <div className="flex items-center gap-2">

          <Database
            size={18}
            className="text-teal-600"
          />

          <span className="font-medium">
            {value}
          </span>

        </div>
      )
    },
    {
      key: "records",
      label: "Records"
    },
    {
      key: "columns",
      label: "Columns"
    },
    {
      key: "createdDate",
      label: "Created At",
      render: (value) => formatDateTime(value)
    },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <span className="bg-green-100 text-green-700
        px-3 py-1 rounded-full text-xs font-medium">
          {value}
        </span>
      )
    }
  ];

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">

          <Database
            size={22}
            className="text-teal-600"
          />

          <h2 className="text-lg font-semibold text-slate-800">
            Available Database Tables
          </h2>

        </div>

        <span className="text-sm text-slate-500">
          {tables.length} Tables
        </span>

      </div>

      <p className="mt-2 text-sm text-slate-500">
        Explore processed datasets stored in PostgreSQL.
      </p>

      <div className="mt-5">

        <DataTable
          columns={columns}
          data={tables}
        />

      </div>

    </div>
  );
}

export default DatabaseTableList;