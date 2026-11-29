import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function PipelineActivityChart({ data }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

      <h2 className="text-lg font-semibold text-slate-800">
        Pipeline Activity
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        Successful and failed pipeline executions
      </p>

      <div className="h-72 mt-6">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis dataKey="day" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="successful"
              name="Successful Runs"
              stroke="#16a34a"
              strokeWidth={3}
            />

            <Line
              type="monotone"
              dataKey="failed"
              name="Failed Runs"
              stroke="#dc2626"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>
      

    </div>
  );
}

export default PipelineActivityChart;