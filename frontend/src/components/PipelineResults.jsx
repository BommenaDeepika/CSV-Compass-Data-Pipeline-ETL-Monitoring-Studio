import StatCard from "./StatCard";

import {
  Database,
  CircleCheck,
  CircleX,
  Clock
} from "lucide-react";

function PipelineResults({ results }) {

  if (!results) {
    return null;
  }

  const stats = [
    {
      title: "Total Records",
      value: results.totalRecords,
      icon: Database,
      color: "text-blue-600"
    },
    {
      title: "Successful Records",
      value: results.successfulRecords,
      icon: CircleCheck,
      color: "text-green-600"
    },
    {
      title: "Removed / Rejected Records",
      value: results.rejectedRecords,
      icon: CircleX,
      color: "text-red-600"
    },
    {
      title: "Execution Duration",
      value: results.duration,
      icon: Clock,
      color: "text-teal-600"
    }
  ];

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <h2 className="text-lg font-semibold text-slate-800">
        Pipeline Execution Results
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Demo results — not actual processed data.
      </p>

      <div className="mt-5 grid grid-cols-1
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

    </div>
  );
}

export default PipelineResults;