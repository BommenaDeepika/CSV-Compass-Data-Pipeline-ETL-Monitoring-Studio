import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function MonthlySalesChart({ data = [] }) {
  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <h2 className="text-lg font-semibold text-slate-800">
        Monthly Sales Revenue
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Track monthly revenue trends.
      </p>

      <div className="mt-6 h-72">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip
              formatter={(value) => [
                `₹${Number(value).toLocaleString("en-IN")}`,
                "Revenue"
              ]}
            />

            <Bar
              dataKey="revenue"
              fill="#0d9488"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default MonthlySalesChart;