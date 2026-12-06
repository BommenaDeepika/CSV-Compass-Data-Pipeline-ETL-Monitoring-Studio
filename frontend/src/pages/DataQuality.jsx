
import { useState, useEffect } from "react";

import StatCard from "../components/StatCard";
import ValidationIssues from "../components/ValidationIssues";
import ErrorMessage from "../components/ErrorMessage";

import {
  Database,
  TriangleAlert,
  Copy,
  FileSpreadsheet,
  CircleCheck
} from "lucide-react";

import { getQualityReport } from "../services/qualityService";

function DataQuality() {

  // Load saved datasets
  const [datasets] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("csvCompassDatasets")
      ) || [];
    } catch {
      return [];
    }
  });

  const [selectedDatasetId, setSelectedDatasetId] =
    useState(datasets[0]?.id || "");

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch quality report
  useEffect(() => {

    async function fetchQualityReport() {

      if (!selectedDatasetId) {
        setReport(null);
        return;
      }

      setLoading(true);
      setError("");
      setReport(null);

      try {

        const data = await getQualityReport(
          selectedDatasetId
        );

        setReport(data);

      } catch (err) {

        setError(
          err.response?.data?.detail ||
          err.message ||
          "Unable to fetch quality report."
        );

      } finally {

        setLoading(false);

      }
    }

    fetchQualityReport();

  }, [selectedDatasetId]);

  // Calculate Quality Score
  const qualityScore = report
    ? report.total_rows > 0
      ? Math.max(
          0,
          Math.round(
            (
              1 -
              (
                (report.total_missing_values || 0) +
                (report.duplicate_rows || 0)
              ) / report.total_rows
            ) * 100
          )
        )
      : 0
    : 0;

  // Generate validation issues
  const issues = report
    ? [
        ...(report.duplicate_rows > 0
          ? [
              {
                id: 1,
                issue: "Duplicate Records",
                count: report.duplicate_rows,
                severity: "Medium",
                status: "Detected"
              }
            ]
          : []),

        ...(report.total_missing_values > 0
          ? [
              {
                id: 2,
                issue: "Missing Values",
                count: report.total_missing_values,
                severity: "High",
                status: "Detected"
              }
            ]
          : [])
      ]
    : [];

  // Statistics
  const stats = report
    ? [
        {
          title: "Total Records",
          value: report.total_rows ?? 0,
          icon: Database,
          color: "text-blue-600"
        },
        {
          title: "Total Columns",
          value: report.total_columns ?? 0,
          icon: FileSpreadsheet,
          color: "text-teal-600"
        },
        {
          title: "Missing Values",
          value: report.total_missing_values ?? 0,
          icon: TriangleAlert,
          color: "text-yellow-600"
        },
        {
          title: "Duplicate Records",
          value: report.duplicate_rows ?? 0,
          icon: Copy,
          color: "text-purple-600"
        }
      ]
    : [];

  return (
    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Data Quality
      </h1>

      <p className="mt-2 text-slate-500">
        Monitor dataset quality and validation results.
      </p>

      {/* Dataset Selector */}

      <div className="mt-6 bg-white border
      border-slate-200 rounded-xl p-5 shadow-sm">

        <label
          htmlFor="datasetSelect"
          className="block text-sm font-medium
          text-slate-700 mb-2"
        >
          Select Dataset
        </label>

        {datasets.length > 0 ? (

          <select
            id="datasetSelect"
            value={selectedDatasetId}
            onChange={(event) =>
              setSelectedDatasetId(event.target.value)
            }
            className="w-full sm:w-96 border
            border-slate-300 rounded-lg px-4 py-3
            bg-white text-slate-700"
          >

            {datasets.map((dataset) => (

              <option
                key={dataset.id}
                value={dataset.id}
              >
                {dataset.name}
              </option>

            ))}

          </select>

        ) : (

          <p className="text-sm text-slate-500">
            No uploaded datasets found. Upload a CSV
            from the Data Sources page first.
          </p>

        )}

      </div>

      {/* Error */}

      {error && (

        <div className="mt-6">
          <ErrorMessage message={error} />
        </div>

      )}

      {/* Loading */}

      {loading && (

        <div className="mt-6 bg-white border
        border-slate-200 rounded-xl p-6 text-center">

          <p className="text-teal-600 font-medium">
            Loading quality report...
          </p>

        </div>

      )}

      {/* Report */}

      {report && !loading && (

        <>

          {/* Quality Status */}

          <div className="mt-6 bg-white border
          border-slate-200 rounded-xl p-5 shadow-sm">

            <h2 className="text-lg font-semibold
            text-slate-800">
              Quality Status
            </h2>

            <div className="mt-3">

              <span
                className={`inline-flex px-4 py-2
                rounded-full text-sm font-medium
                ${
                  report.quality_status === "Clean"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {report.quality_status || "Unknown"}
              </span>

            </div>

          </div>

          {/* Quality Score */}

          <div className="mt-6 bg-white border
          border-slate-200 rounded-xl p-5 shadow-sm">

            <div className="flex items-center
            justify-between">

              <div>

                <h2 className="text-lg font-semibold
                text-slate-800">
                  Quality Score
                </h2>

                <p className="mt-1 text-sm
                text-slate-500">
                  Based on missing values and duplicate rows.
                </p>

              </div>

              <div className="text-right">

                <p className="text-3xl font-bold
                text-teal-600">
                  {qualityScore}%
                </p>

              </div>

            </div>

            <div className="mt-4 bg-slate-200
            rounded-full h-3 overflow-hidden">

              <div
                className="bg-teal-500 h-3 rounded-full
                transition-all duration-500"
                style={{
                  width: `${qualityScore}%`
                }}
              />

            </div>

          </div>

          {/* Statistics */}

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

          {/* Validation Issues */}

          <div className="mt-6">

            <ValidationIssues
              issues={issues}
            />

          </div>

          {/* Missing Values by Column */}

          <div className="mt-6 bg-white border
          border-slate-200 rounded-xl p-5 shadow-sm">

            <div className="flex items-center gap-2">

              <TriangleAlert
                size={22}
                className="text-yellow-600"
              />

              <h2 className="text-lg font-semibold
              text-slate-800">
                Missing Values by Column
              </h2>

            </div>

            <p className="mt-2 text-sm text-slate-500">
              Missing values detected in individual columns.
            </p>

            <div className="mt-5 overflow-x-auto">

              <table className="w-full text-sm
              text-left">

                <thead className="bg-slate-50
                text-slate-600">

                  <tr>

                    <th className="px-4 py-3">
                      Column
                    </th>

                    <th className="px-4 py-3">
                      Missing Values
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {Object.entries(
                    report.missing_values_per_column || {}
                  ).map(([column, count]) => (

                    <tr
                      key={column}
                      className="border-b
                      border-slate-100"
                    >

                      <td className="px-4 py-3
                      text-slate-700 font-medium">
                        {column}
                      </td>

                      <td className="px-4 py-3
                      text-slate-700">
                        {count}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* Clean Dataset Message */}

          {issues.length === 0 && (

            <div className="mt-6 bg-green-50
            border border-green-200 rounded-xl p-5">

              <div className="flex items-center gap-3">

                <CircleCheck
                  size={24}
                  className="text-green-600"
                />

                <p className="text-green-700
                font-medium">
                  No data quality issues detected.
                </p>

              </div>

            </div>

          )}

        </>

      )}

    </div>
  );
}

export default DataQuality;
