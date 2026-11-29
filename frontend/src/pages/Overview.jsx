import { useState } from "react";
import StatCard from "../components/StatCard";
import PipelineActivityChart from "../components/PipelineActivityChart";
import DataQualityChart from "../components/DataQualityChart";
import RecentExecutions from "../components/RecentExecutions";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";

import {
  Database,
  CircleCheck,
  CircleX,
  ShieldCheck,
  Workflow
} from "lucide-react";

function Overview() {
    const [loading] = useState(false);
    const [error, setError] = useState(null);

  const stats = [
    {
      title: "Records Processed",
      value: "24,850",
      icon: Database,
      color: "text-blue-600"
    },
    {
      title: "Successful Records",
      value: "23,450",
      icon: CircleCheck,
      color: "text-green-600"
    },
    {
      title: "Failed Records",
      value: "1,400",
      icon: CircleX,
      color: "text-red-600"
    },
    {
      title: "Data Quality Score",
      value: "94.4%",
      icon: ShieldCheck,
      color: "text-teal-600"
    },
    {
      title: "Pipeline Success Rate",
      value: "96%",
      icon: Workflow,
      color: "text-purple-600"
    }
  ];
    const pipelineData = [
  { day: "Mon", successful: 12, failed: 2 },
  { day: "Tue", successful: 18, failed: 3 },
  { day: "Wed", successful: 15, failed: 1 },
  { day: "Thu", successful: 24, failed: 4 },
  { day: "Fri", successful: 20, failed: 2 },
  { day: "Sat", successful: 28, failed: 3 },
  { day: "Sun", successful: 32, failed: 1 }
];
const qualityData = [
  {
    name: "Successful Records",
    value: 23450,
    color: "#16a34a"
  },
  {
    name: "Failed Records",
    value: 1400,
    color: "#ef4444"
  }
];
const recentRuns = [
  {
    id: "RUN-001",
    dataset: "sales.csv",
    status: "Success",
    duration: "2.4s"
  },
  {
    id: "RUN-002",
    dataset: "customers.csv",
    status: "Failed",
    duration: "1.2s"
  },
  {
    id: "RUN-003",
    dataset: "orders.csv",
    status: "Success",
    duration: "3.5s"
  },
  {
    id: "RUN-004",
    dataset: "products.csv",
    status: "Running",
    duration: "—"
  },
  {
    id: "RUN-005",
    dataset: "inventory.csv",
    status: "Success",
    duration: "2.1s"
  }
];
if (loading) {
  return <Loading message="Loading dashboard data..." />;
}

if (error) {
  return (
    <ErrorMessage
      message={error}
      onRetry={() => setError(null)}
    />
  );
}
  return (
    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Overview
      </h1>

      <p className="mt-2 text-slate-500">
        Monitor your datasets and ETL pipeline performance.
      </p>

      <p className="mt-4 text-xs text-slate-500">
        Demo data
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2
      lg:grid-cols-3 2xl:grid-cols-5 gap-4 mt-4">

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
           <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-6">

        <div className="xl:col-span-2 min-w-0">
          <PipelineActivityChart data={pipelineData} />
        </div>

        <div className="min-w-0">
          <DataQualityChart data={qualityData} />
        </div>

      </div>

      {/* Recent Pipeline Executions */}

      <div className="mt-6">
        <RecentExecutions data={recentRuns} />
      </div>

    </div>
  );
}

export default Overview;