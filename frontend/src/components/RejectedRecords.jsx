import DataTable from "./DataTable";
import { FileWarning } from "lucide-react";

function RejectedRecords({ records = [] }) {

  const columns = [
    {
      key: "rowNumber",
      label: "Row No."
    },
    {
      key: "column",
      label: "Column"
    },
    {
      key: "invalidValue",
      label: "Invalid Value"
    },
    {
      key: "reason",
      label: "Rejection Reason",
      render: (value) => (
        <span className="text-red-600 font-medium">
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

          <FileWarning
            size={22}
            className="text-red-600"
          />

          <h2 className="text-lg font-semibold text-slate-800">
            Rejected Records
          </h2>

        </div>

        <span className="text-sm text-slate-500">
          {records.length} records
        </span>

      </div>

      <p className="mt-2 text-sm text-slate-500">
        Review records that failed data validation.
      </p>

      <div className="mt-5">

        <DataTable
          columns={columns}
          data={records}
        />

      </div>

    </div>
  );
}

export default RejectedRecords;