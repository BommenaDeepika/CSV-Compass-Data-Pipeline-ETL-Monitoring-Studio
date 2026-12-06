
import DataTable from "./DataTable";
import { FileSpreadsheet, Eye } from "lucide-react";
import { formatDateTime } from "../utils/dateFormatter";

function DatasetTable({ datasets = [], onPreview }) {

  const columns = [
    {
      key: "name",
      label: "File Name",
      render: (value) => (
        <div className="flex items-center gap-2">
          <FileSpreadsheet
            size={20}
            className="text-teal-600"
          />
          <span className="font-medium">
            {value}
          </span>
        </div>
      )
    },
    {
      key: "size",
      label: "File Size"
    },
    {
      key: "uploadedDate",
      label: "Uploaded At",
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
    },
    {
      key: "id",
      label: "Action",
      render: (value, row) => (
        <button
          type="button"
          onClick={() => onPreview?.(value, row)}
          className="inline-flex items-center gap-2
          text-teal-700 hover:text-teal-900
          font-medium text-sm"
        >
          <Eye size={16} />
          Preview
        </button>
      )
    }
  ];

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">
          Uploaded Datasets
        </h2>

        <span className="text-sm text-slate-500">
          {datasets.length} Datasets
        </span>
      </div>

      <div className="mt-5">
        <DataTable
          columns={columns}
          data={datasets}
        />
      </div>

    </div>
  );
}

export default DatasetTable;
