
import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Database,
  RefreshCw,
  ShieldCheck,
  Timer,
  XCircle,
  Zap,
} from "lucide-react";

import { getDashboardOverview } from "../services/dashboardService";

function formatDuration(seconds) {
  if (seconds === null || seconds === undefined) return "N/A";

  const value = Number(seconds);

  if (!Number.isFinite(value)) return "N/A";

  if (value < 60) return `${value.toFixed(2)} sec`;

  const minutes = Math.floor(value / 60);
  const remainingSeconds = (value % 60).toFixed(0);

  return `${minutes}m ${remainingSeconds}s`;
}

function formatDate(value) {
  if (!value) return "N/A";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString();
}

function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <Icon size={22} className="text-teal-600" />
      </div>

      <p className="mt-3 text-2xl font-bold text-slate-800">
        {value}
      </p>

      {description && (
        <p className="mt-2 text-xs text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  const isSuccess = status === "Success";
  const isFailure = status === "Failed";

  const styles = isSuccess
    ? "bg-green-100 text-green-700"
    : isFailure
    ? "bg-red-100 text-red-700"
    : "bg-slate-100 text-slate-700";

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles}`}>
      {status || "Unknown"}
    </span>
  );
}

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAnalytics() {
    setLoading(true);
    setError("");

    try {
      const data = await getDashboardOverview();
      setAnalytics(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.message ||
          "Failed to load dashboard analytics."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={32}
            className="mx-auto animate-spin text-teal-600"
          />
          <p className="mt-3 text-slate-500">
            Loading pipeline analytics...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <h2 className="font-semibold text-red-700">
          Unable to load analytics
        </h2>

        <p className="mt-2 text-sm text-red-600">
          {typeof error === "string" ? error : JSON.stringify(error)}
        </p>

        <button
          onClick={loadAnalytics}
          className="mt-4 flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          <RefreshCw size={16} />
          Retry
        </button>
      </div>
    );
  }

  if (!analytics) return null;

  const totalExecutions = analytics.total_executions ?? 0;
  const successfulRuns = analytics.successful_runs ?? 0;
  const failedRuns = analytics.failed_runs ?? 0;
  const totalRowsLoaded = analytics.total_rows_loaded ?? 0;
  const totalTables = analytics.total_database_tables ?? 0;
  const storedRecords = analytics.total_stored_records ?? 0;

  const successRate =
    totalExecutions > 0
      ? ((successfulRuns / totalExecutions) * 100).toFixed(1)
      : "0.0";

  const recentExecutions = analytics.recent_executions ?? [];
  const monthlyTrend = analytics.monthly_trend ?? [];
  const performanceTrend = analytics.performance_trend ?? [];
  const failureInsights = analytics.failure_insights ?? [];

  // Data quality summary is scoped to recent executions
  const cleanRuns = recentExecutions.filter(
    (item) => item.quality_status === "Clean"
  ).length;

  const issueRuns = recentExecutions.filter(
    (item) => item.quality_status === "Issues Found"
  ).length;

  const unknownQualityRuns = recentExecutions.length - cleanRuns - issueRuns;

  const sortedPerformance = [...performanceTrend].reverse();

  const maxDuration = Math.max(
    1,
    ...sortedPerformance.map((item) =>
      Number(item.duration_seconds || 0)
    )
  );

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Pipeline Analytics
          </h1>

          <p className="mt-2 text-slate-500">
            Monitor ETL execution, data quality, performance and failures.
          </p>
        </div>

        <button
          onClick={loadAnalytics}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw size={16} />
          Refresh Analytics
        </button>
      </div>

      {/* Main Statistics */}
      <section>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Executions"
            value={totalExecutions}
            description="All recorded pipeline executions"
            icon={Activity}
          />

          <StatCard
            title="Successful Runs"
            value={successfulRuns}
            description="Successfully completed pipelines"
            icon={CheckCircle2}
          />

          <StatCard
            title="Failed Runs"
            value={failedRuns}
            description="Pipeline executions that failed"
            icon={XCircle}
          />

          <StatCard
            title="Success Rate"
            value={`${successRate}%`}
            description="Successful executions / total runs"
            icon={Zap}
          />

          <StatCard
            title="Rows Loaded"
            value={totalRowsLoaded.toLocaleString()}
            description="Total rows loaded across executions"
            icon={Database}
          />

          <StatCard
            title="Database Tables"
            value={totalTables}
            description="Tables currently in the database"
            icon={Database}
          />

          <StatCard
            title="Stored Records"
            value={storedRecords.toLocaleString()}
            description="Records currently stored"
            icon={Database}
          />

          <StatCard
            title="Failure Rate"
            value={`${analytics.failure_rate ?? 0}%`}
            description="Failed executions / total runs"
            icon={AlertTriangle}
          />

        </div>
      </section>

      {/* Pipeline Performance */}
      <section>
        <h2 className="text-lg font-semibold text-slate-800">
          Pipeline Performance Monitoring
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Execution duration statistics based on runs with valid timestamps.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">

          <StatCard
            title="Average Execution Time"
            value={formatDuration(analytics.average_execution_time)}
            description="Average duration of measured runs"
            icon={Clock}
          />

          <StatCard
            title="Fastest Execution"
            value={formatDuration(
              analytics.fastest_execution?.duration_seconds
            )}
            description={
              analytics.fastest_execution?.table_name
                ? `Table: ${analytics.fastest_execution.table_name}`
                : "Shortest measured execution"
            }
            icon={Zap}
          />

          <StatCard
            title="Slowest Execution"
            value={formatDuration(
              analytics.slowest_execution?.duration_seconds
            )}
            description={
              analytics.slowest_execution?.table_name
                ? `Table: ${analytics.slowest_execution.table_name}`
                : "Longest measured execution"
            }
            icon={Timer}
          />

        </div>
      </section>

      {/* Execution Duration Trend */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">
          Execution Duration Trend
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Latest measurable executions. Bar height represents execution time.
        </p>

        {sortedPerformance.length === 0 ? (
          <p className="mt-6 text-sm text-slate-500">
            No execution duration data is available yet.
          </p>
        ) : (
          <div className="mt-6 space-y-4">
            {sortedPerformance.map((execution, index) => {
              const duration = Number(
                execution.duration_seconds || 0
              );

              const width = Math.max(
                2,
                (duration / maxDuration) * 100
              );

              return (
                <div key={execution.execution_id || index}>
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-medium text-slate-700">
                      {execution.table_name || "Unnamed table"}
                    </span>

                    <span className="text-slate-500">
                      {formatDuration(duration)}
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${
                        execution.status === "Failed"
                          ? "bg-red-500"
                          : "bg-teal-500"
                      }`}
                      style={{ width: `${width}%` }}
                    />
                  </div>

                  <p className="mt-1 text-xs text-slate-400">
                    {formatDate(execution.start_time)}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Monthly Execution Trend */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">
          Monthly Execution Trend
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Monthly pipeline execution statistics.
        </p>

        {monthlyTrend.length === 0 ? (
          <p className="mt-6 text-sm text-slate-500">
            No monthly trend data available.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {monthlyTrend.map((month) => (
              <div
                key={month.month}
                className="rounded-lg border border-slate-100 bg-slate-50 p-4"
              >
                <p className="font-semibold text-slate-800">
                  {month.month}
                </p>

                <div className="mt-3 space-y-2 text-sm">
                  <p className="text-slate-600">
                    Total: <strong>{month.total}</strong>
                  </p>

                  <p className="text-green-700">
                    Successful: <strong>{month.successful}</strong>
                  </p>

                  <p className="text-red-700">
                    Failed: <strong>{month.failed}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Data Quality Summary */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
          <ShieldCheck size={20} className="text-teal-600" />
          Data Quality Summary
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Quality classification of the latest {recentExecutions.length} executions.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-green-700">Clean Runs</p>
            <p className="mt-2 text-2xl font-bold text-green-800">
              {cleanRuns}
            </p>
          </div>

          <div className="rounded-lg bg-orange-50 p-4">
            <p className="text-sm text-orange-700">Issues Found</p>
            <p className="mt-2 text-2xl font-bold text-orange-800">
              {issueRuns}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-700">Unclassified</p>
            <p className="mt-2 text-2xl font-bold text-slate-800">
              {unknownQualityRuns}
            </p>
          </div>

        </div>
      </section>

      {/* Failure Insights */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
          <AlertTriangle size={20} className="text-red-500" />
          Failure Insights
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Details from the latest recorded failed executions.
        </p>

        {failureInsights.length === 0 ? (
          <div className="mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-700">
            No recorded pipeline failures to display.
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {failureInsights.map((failure) => (
              <div
                key={failure.execution_id}
                className="rounded-lg border border-red-100 bg-red-50/50 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-800">
                      {failure.table_name || "Unnamed table"}
                    </p>

                    <p className="mt-1 break-all font-mono text-xs text-slate-500">
                      {failure.execution_id}
                    </p>
                  </div>

                  <StatusBadge status="Failed" />
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-slate-500">
                      Failure Stage
                    </p>
                    <p className="mt-1 font-medium text-red-700">
                      {failure.failure_stage || "Unknown"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Rows Extracted
                    </p>
                    <p className="mt-1 font-medium text-slate-800">
                      {failure.rows_extracted ?? 0}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Rows Loaded
                    </p>
                    <p className="mt-1 font-medium text-slate-800">
                      {failure.rows_loaded ?? 0}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-medium text-red-700">
                    Error Details
                  </p>

                  <p className="mt-1 break-words rounded-lg bg-white p-3 text-sm text-slate-700">
                    {failure.error_message || "Unknown error"}
                  </p>
                </div>

                <p className="mt-3 text-xs text-slate-500">
                  {formatDate(failure.start_time)}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent Pipeline Executions */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">
          Recent Pipeline Executions
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Latest recorded pipeline runs.
        </p>

        {recentExecutions.length === 0 ? (
          <p className="mt-6 text-sm text-slate-500">
            No execution history available.
          </p>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="border-b bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Execution ID</th>
                  <th className="px-4 py-3">Table</th>
                  <th className="px-4 py-3">Rows Loaded</th>
                  <th className="px-4 py-3">Duration</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Quality</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>

              <tbody>
                {recentExecutions.map((execution) => (
                  <tr
                    key={execution.execution_id}
                    className="border-b last:border-0 hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 font-mono text-xs">
                      {execution.execution_id}
                    </td>

                    <td className="px-4 py-3">
                      {execution.table_name || "N/A"}
                    </td>

                    <td className="px-4 py-3">
                      {execution.rows_loaded ?? 0}
                    </td>

                    <td className="px-4 py-3">
                      {formatDuration(execution.duration_seconds)}
                    </td>

                    <td className="px-4 py-3">
                      <StatusBadge status={execution.status} />
                    </td>

                    <td className="px-4 py-3">
                      {execution.quality_status || "N/A"}
                    </td>

                    <td className="px-4 py-3 text-xs text-slate-500">
                      {formatDate(execution.start_time)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

    </div>
  );
}

export default Analytics;
