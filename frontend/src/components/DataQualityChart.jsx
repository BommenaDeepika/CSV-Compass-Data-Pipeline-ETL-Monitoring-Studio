import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function DataQualityChart({ data }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

      <h2 className="text-lg font-semibold text-slate-800">
        Data Quality
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        Distribution of processed records
      </p>

      <div className="h-72 mt-6">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={2}
            >

              {data.map((item) => (
                <Cell
                  key={item.name}
                  fill={item.color}
                />
              ))}

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default DataQualityChart;