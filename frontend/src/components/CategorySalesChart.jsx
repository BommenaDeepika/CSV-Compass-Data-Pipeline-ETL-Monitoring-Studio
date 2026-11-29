import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function CategorySalesChart({ data = [] }) {

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <h2 className="text-lg font-semibold text-slate-800">
        Sales by Category
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Distribution of sales across product categories.
      </p>

      <div className="mt-6 h-72">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={95}
              paddingAngle={3}
            >

              {data.map((item) => (
                <Cell
                  key={item.name}
                  fill={item.color}
                />
              ))}

            </Pie>

            <Tooltip
              formatter={(value) => [
                `${value}%`,
                "Sales Share"
              ]}
            />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default CategorySalesChart;