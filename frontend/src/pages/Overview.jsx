
import { useState, useEffect, useCallback } from "react";

import StatCard from "../components/StatCard";
import PipelineActivityChart from "../components/PipelineActivityChart";
import DataQualityChart from "../components/DataQualityChart";
import RecentExecutions from "../components/RecentExecutions";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";

import { getDashboardOverview } from "../services/dashboardService";

import {
  Database,
  CircleCheck,
  CircleX,
  ShieldCheck,
  Workflow,
  Clock,
  Zap,
  RefreshCw,
  Server,
  Activity,
  AlertTriangle,
  Table2,
  HardDrive,
  CalendarClock
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

// Format execution duration
function formatDuration(value) {
  if (
    value === null ||
    value === undefined ||
    !Number.isFinite(Number(value))
  ) {
    return "—";
  }

  return `${Number(value).toFixed(2)}s`;
}

// Format date and time
function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return String(value);

  return date.toLocaleString();
}

// Reusable section heading
function SectionHeading({ title, subtitle, icon: Icon }) {
  return (
    <div className="flex items-start gap-3 mb-5">
      {Icon && (
        <div className="p-2 rounded-lg bg-teal-50 text-teal-700">
          <Icon size={20} />
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          {title}
        </h2>

        {subtitle && (
          <p className="text-sm text-slate-500 mt-1">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

function Overview() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // Fetch dashboard data
  const fetchDashboardData = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError(null);

      const response = await getDashboardOverview();

      setDashboardData(response);
    } catch (err) {
      console.error("Dashboard API error:", err);

      setError(
        err.response?.data?.detail ||
        "Unable to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading) {
    return <Loading message="Loading dashboard data..." />;
  }

  if (error && !dashboardData) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => fetchDashboardData()}
      />
    );
  }

  if (!dashboardData) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <p className="text-slate-500">
          No dashboard data available.
        </p>
      </div>
    );
  }

  // Main statistics
  const totalExecutions = dashboardData.total_executions || 0;
  const successfulRuns = dashboardData.successful_runs || 0;
  const failedRuns = dashboardData.failed_runs || 0;
  const totalRowsLoaded = dashboardData.total_rows_loaded || 0;

  const successRate =
    totalExecutions > 0
      ? ((successfulRuns / totalExecutions) * 100).toFixed(1)
      : "0.0";

  // KPI cards
  const stats = [
    {
      title: "Total Executions",
      value: totalExecutions.toLocaleString(),
      icon: Database,
      color: "text-blue-600"
    },
    {
      title: "Successful Executions",
      value: successfulRuns.toLocaleString(),
      icon: CircleCheck,
      color: "text-green-600"
    },
    {
      title: "Failed Executions",
      value: failedRuns.toLocaleString(),
      icon: CircleX,
      color: "text-red-600"
    },
    {
      title: "Total Rows Loaded",
      value: totalRowsLoaded.toLocaleString(),
      icon: ShieldCheck,
      color: "text-teal-600"
    },
    {
      title: "Pipeline Success Rate",
      value: `${successRate}%`,
      icon: Workflow,
      color: "text-purple-600"
    },
    {
      title: "Average Execution Time",
      value: formatDuration(dashboardData.average_execution_time),
      icon: Clock,
      color: "text-blue-600"
    },
    {
      title: "Fastest Execution",
      value: formatDuration(
        dashboardData.fastest_execution?.duration_seconds
      ),
      icon: Zap,
      color: "text-green-600"
    },
    {
      title: "Slowest Execution",
      value: formatDuration(
        dashboardData.slowest_execution?.duration_seconds
      ),
      icon: Clock,
      color: "text-orange-600"
    }
  ];

  // Monthly pipeline activity
  const pipelineData = (
    dashboardData.monthly_trend || []
  ).map((item) => ({
    day: item.month,
    successful: item.successful || 0,
    failed: item.failed || 0
  }));

  // Execution status distribution
  const qualityData = [
    {
      name: "Successful Executions",
      value: successfulRuns,
      color: "#16a34a"
    },
    {
      name: "Failed Executions",
      value: failedRuns,
      color: "#ef4444"
    }
  ].filter((item) => item.value > 0);

  // Recent pipeline executions
  const rawRecentRuns = dashboardData.recent_executions || [];

  const recentRuns = rawRecentRuns.map((item) => ({
    id: item.execution_id,
    dataset: item.table_name || "Unknown dataset",
    status: item.status,
    duration: formatDuration(item.duration_seconds)
  }));

  // Performance chart using recent execution timings
  const performanceData = [...rawRecentRuns]
    .reverse()
    .filter((item) => Number.isFinite(Number(item.duration_seconds)))
    .map((item, index) => ({
      execution: `Run ${index + 1}`,
      duration: Number(item.duration_seconds)
    }));

  // Failure insights
  const failureInsights = dashboardData.failure_insights || [];

  // Database statistics
  const totalDatabaseTables = dashboardData.total_database_tables ?? 0;
  const totalStoredRecords = dashboardData.total_stored_records ?? 0;

  return (
    <div className="space-y-8">

      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Overview
          </h1>

          <p className="mt-2 text-slate-500">
            Monitor your datasets and ETL pipeline performance.
          </p>

          <p className="mt-2 text-xs text-green-600 font-medium">
            ● Live data from CSV Compass backend
          </p>
        </div>

        <button
          onClick={() => fetchDashboardData(true)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 disabled:opacity-60 transition"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          {refreshing ? "Refreshing..." : "Refresh Dashboard"}
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Refresh failed: {error}
        </div>
      )}

      {/* KPI Cards */}
      <section>
        <SectionHeading
          title="Pipeline Overview"
          subtitle="Key execution and performance indicators"
          icon={Activity}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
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
      </section>

      {/* Pipeline Charts */}
      <section>
        <SectionHeading
          title="Pipeline Analytics"
          subtitle="Monthly execution activity and execution status"
          icon={Workflow}
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2 min-w-0">
            <PipelineActivityChart data={pipelineData} />
          </div>

          <div className="min-w-0">
            <DataQualityChart data={qualityData} />
          </div>
        </div>
      </section>

      {/* Performance Monitoring */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <SectionHeading
          title="Performance Monitoring"
          subtitle="Execution duration across recent pipeline runs"
          icon={Clock}
        />

        {performanceData.length > 0 ? (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={performanceData}
                margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="execution"
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `${value}s`}
                />

                <Tooltip
                  formatter={(value) => [
                    `${Number(value).toFixed(3)}s`,
                    "Execution Time"
                  ]}
                />

                <Bar
                  dataKey="duration"
                  name="Execution Time"
                  fill="#0d9488"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-sm text-slate-500 py-8 text-center">
            No execution timing data available yet.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
          <div className="rounded-lg bg-blue-50 p-4">
            <p className="text-sm text-slate-500">
              Average Duration
            </p>
            <p className="text-xl font-bold text-blue-700 mt-2">
              {formatDuration(dashboardData.average_execution_time)}
            </p>
          </div>

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-slate-500">
              Fastest Run
            </p>
            <p className="text-xl font-bold text-green-700 mt-2">
              {formatDuration(
                dashboardData.fastest_execution?.duration_seconds
              )}
            </p>
          </div>

          <div className="rounded-lg bg-orange-50 p-4">
            <p className="text-sm text-slate-500">
              Slowest Run
            </p>
            <p className="text-xl font-bold text-orange-700 mt-2">
              {formatDuration(
                dashboardData.slowest_execution?.duration_seconds
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Database Storage */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <SectionHeading
          title="Database Storage Summary"
          subtitle="Current database storage statistics"
          icon={HardDrive}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-4 rounded-xl border border-slate-200 p-5">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <Table2 size={25} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Database Tables
              </p>
              <p className="text-2xl font-bold text-slate-800 mt-1">
                {Number(totalDatabaseTables).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-200 p-5">
            <div className="rounded-lg bg-teal-50 p-3 text-teal-600">
              <Server size={25} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Total Stored Records
              </p>
              <p className="text-2xl font-bold text-slate-800 mt-1">
                {Number(totalStoredRecords).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Failure Insights */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <SectionHeading
          title="Failure Insights"
          subtitle="Understand why pipeline executions failed"
          icon={AlertTriangle}
        />

        {failureInsights.length > 0 ? (
          <div className="space-y-4">
            {failureInsights.map((failure, index) => (
              <div
                key={failure.execution_id || index}
                className="rounded-xl border border-red-100 bg-red-50/40 p-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-800">
                      {failure.table_name || "Unknown dataset"}
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Execution ID: {failure.execution_id || "—"}
                    </p>
                  </div>

                  <span className="inline-flex w-fit items-center rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                    Failed
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                  <div>
                    <p className="text-xs text-slate-500">
                      Failure Stage
                    </p>
                    <p className="text-sm font-medium text-red-700 mt-1">
                      {failure.failure_stage || "Not specified"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Rows Extracted
                    </p>
                    <p className="text-sm font-medium text-slate-800 mt-1">
                      {Number(failure.rows_extracted || 0).toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Rows Loaded
                    </p>
                    <p className="text-sm font-medium text-slate-800 mt-1">
                      {Number(failure.rows_loaded || 0).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-red-100 bg-white p-3">
                  <p className="text-xs font-semibold text-slate-500 mb-1">
                    Error Details
                  </p>

                  <p className="text-sm text-red-700 break-words">
                    {failure.error_message || "No error details available."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-green-50 border border-green-100 p-6 text-center">
            <CircleCheck
              size={30}
              className="mx-auto text-green-600 mb-2"
            />

            <p className="font-medium text-green-800">
              No failure insights available
            </p>

            <p className="text-sm text-green-700 mt-1">
              Failed execution details will appear here when available.
            </p>
          </div>
        )}
      </section>

      {/* Recent Executions */}
      <section>
        <SectionHeading
          title="Recent Executions"
          subtitle="Latest pipeline execution activity"
          icon={CalendarClock}
        />

        <RecentExecutions data={recentRuns} />
      </section>

    </div>
  );
}

export default Overview;
