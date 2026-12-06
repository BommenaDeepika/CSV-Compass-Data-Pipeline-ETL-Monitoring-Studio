import { useState } from "react";
import DataTable from "./DataTable";
import { Database, Eye, X, Loader2 } from "lucide-react";
import {
  getTableData,
  getTableSchema
} from "../services/databaseTableService";

function DatabaseTableList({ tables = [] }) {

  const [selectedTable, setSelectedTable] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [schema, setSchema] = useState([]);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [error, setError] = useState("");

  const columns = [
    {
      key: "name",
      label: "Table Name",
      render: (value, row) => (
        <button
          onClick={() => handleViewTable(value)}
          className="flex items-center gap-2 text-left
          text-teal-700 hover:text-teal-900 font-medium"
        >
          <Database size={18} className="shrink-0" />
          <span>{value}</span>
        </button>
      )
    },
    {
      key: "records",
      label: "Records",
      render: (value) => (
        <span className="font-medium">
          {Number(value || 0).toLocaleString("en-IN")}
        </span>
      )
    },
    {
      key: "columns",
      label: "Columns"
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
      key: "action",
      label: "Action",
      render: (_, row) => (
        <button
          onClick={() => handleViewTable(row.name)}
          className="flex items-center gap-1 text-blue-600
          hover:text-blue-800"
        >
          <Eye size={16} />
          View
        </button>
      )
    }
  ];

  async function handleViewTable(tableName) {

    setSelectedTable(tableName);
    setTableData([]);
    setSchema([]);
    setError("");
    setLoadingDetails(true);

    try {

      const [dataResponse, schemaResponse] = await Promise.all([
        getTableData(tableName),
        getTableSchema(tableName)
      ]);

      setTableData(dataResponse.data || []);
      setSchema(schemaResponse.columns || []);

    } catch (err) {

      setError(
        err.response?.data?.detail ||
        "Unable to load table details."
      );

    } finally {

      setLoadingDetails(false);

    }
  }

  function closeDetails() {
    setSelectedTable(null);
    setTableData([]);
    setSchema([]);
    setError("");
  }

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      {/* Header */}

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

      {/* Description */}

      <p className="mt-2 text-sm text-slate-500">
        Explore datasets stored in your SQLite database.
      </p>

      {/* Table List */}

      <div className="mt-5">

        <DataTable
          columns={columns}
          data={tables}
        />

      </div>

      {/* Table Details */}

      {selectedTable && (

        <div className="mt-8 border border-slate-200
        rounded-xl overflow-hidden">

          {/* Details Header */}

          <div className="flex items-center justify-between
          bg-slate-50 p-4 border-b border-slate-200">

            <div>

              <h3 className="font-semibold text-slate-800">
                Table Details
              </h3>

              <p className="text-sm text-teal-700 mt-1">
                {selectedTable}
              </p>

            </div>

            <button
              onClick={closeDetails}
              className="p-2 rounded-lg hover:bg-slate-200
              text-slate-500"
              title="Close table details"
            >
              <X size={20} />
            </button>

          </div>

          {/* Loading */}

          {loadingDetails && (

            <div className="p-8 flex items-center justify-center
            gap-3 text-slate-500">

              <Loader2 size={20} className="animate-spin" />

              Loading table data...

            </div>

          )}

          {/* Error */}

          {!loadingDetails && error && (

            <div className="p-4 text-red-600 bg-red-50">
              {error}
            </div>

          )}

          {/* Details */}

          {!loadingDetails && !error && (

            <div className="p-4 space-y-6">

              {/* Statistics */}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className="bg-blue-50 rounded-lg p-4">

                  <p className="text-sm text-slate-500">
                    Table Name
                  </p>

                  <p className="font-semibold text-slate-800 mt-1
                  break-all">
                    {selectedTable}
                  </p>

                </div>

                <div className="bg-teal-50 rounded-lg p-4">

                  <p className="text-sm text-slate-500">
                    Preview Rows
                  </p>

                  <p className="text-xl font-bold text-slate-800 mt-1">
                    {tableData.length}
                  </p>

                </div>

                <div className="bg-purple-50 rounded-lg p-4">

                  <p className="text-sm text-slate-500">
                    Total Columns
                  </p>

                  <p className="text-xl font-bold text-slate-800 mt-1">
                    {schema.length}
                  </p>

                </div>

              </div>

              {/* Schema */}

              <div>

                <h4 className="font-semibold text-slate-800 mb-3">
                  Table Schema
                </h4>

                <div className="overflow-x-auto border
                border-slate-200 rounded-lg">

                  <table className="w-full text-sm text-left">

                    <thead className="bg-slate-50 text-slate-600">

                      <tr>
                        <th className="px-4 py-3">Column Name</th>
                        <th className="px-4 py-3">Data Type</th>
                        <th className="px-4 py-3">Nullable</th>
                      </tr>

                    </thead>

                    <tbody>

                      {schema.map((column, index) => (

                        <tr
                          key={`${column.name}-${index}`}
                          className="border-b border-slate-100"
                        >

                          <td className="px-4 py-3 font-medium
                          text-slate-700">
                            {column.name}
                          </td>

                          <td className="px-4 py-3 text-slate-600">
                            {column.type}
                          </td>

                          <td className="px-4 py-3">

                            {column.nullable ? (
                              <span className="text-amber-600">
                                Yes
                              </span>
                            ) : (
                              <span className="text-green-600">
                                No
                              </span>
                            )}

                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </div>

              {/* Data Preview */}

              <div>

                <h4 className="font-semibold text-slate-800 mb-3">
                  Data Preview
                </h4>

                <div className="overflow-x-auto border
                border-slate-200 rounded-lg">

                  <table className="w-full text-sm text-left">

                    <thead className="bg-slate-50 text-slate-600">

                      <tr>

                        {schema.map((column) => (

                          <th
                            key={column.name}
                            className="px-4 py-3 font-semibold
                            whitespace-nowrap"
                          >
                            {column.name}
                          </th>

                        ))}

                      </tr>

                    </thead>

                    <tbody>

                      {tableData.map((row, rowIndex) => (

                        <tr
                          key={rowIndex}
                          className="border-b border-slate-100
                          hover:bg-slate-50"
                        >

                          {schema.map((column) => (

                            <td
                              key={column.name}
                              className="px-4 py-3 text-slate-700
                              whitespace-nowrap"
                            >

                              {row[column.name] === null ||
                              row[column.name] === undefined
                                ? (
                                  <span className="text-slate-400">
                                    NULL
                                  </span>
                                )
                                : String(row[column.name])}

                            </td>

                          ))}

                        </tr>

                      ))}

                      {tableData.length === 0 && (

                        <tr>

                          <td
                            colSpan={schema.length || 1}
                            className="p-6 text-center text-slate-500"
                          >
                            This table contains no records.
                          </td>

                        </tr>

                      )}

                    </tbody>

                  </table>

                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Showing up to 100 records returned by the backend.
                </p>

              </div>

            </div>

          )}

        </div>

      )}

    </div>
  );
}

export default DatabaseTableList;