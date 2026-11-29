import { ShieldCheck } from "lucide-react";

function QualityScore({ score }) {

  const scoreColor =
    score >= 90
      ? "text-green-600"
      : score >= 70
      ? "text-yellow-600"
      : "text-red-600";

  const barColor =
    score >= 90
      ? "bg-green-500"
      : score >= 70
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center gap-2">

        <ShieldCheck
          size={24}
          className="text-teal-600"
        />

        <h2 className="text-lg font-semibold text-slate-800">
          Overall Data Quality Score
        </h2>

      </div>

      <p className={`mt-5 text-4xl font-bold ${scoreColor}`}>
        {score}%
      </p>

      <div className="mt-4 w-full bg-slate-200
      rounded-full h-3">

        <div
          className={`h-3 rounded-full
          transition-all duration-300 ${barColor}`}
          style={{ width: `${score}%` }}
        />

      </div>

      <p className="mt-3 text-sm text-slate-500">
        Overall quality assessment of the dataset.
      </p>

    </div>
  );
}

export default QualityScore;
