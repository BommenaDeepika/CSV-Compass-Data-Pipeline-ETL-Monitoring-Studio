import StatCard from "../components/StatCard";
import MonthlySalesChart from "../components/MonthlySalesChart";
import CategorySalesChart from "../components/CategorySalesChart";

import {
  IndianRupee,
  ShoppingCart,
  Users,
  TrendingUp
} from "lucide-react";

function Analytics() {

  const stats = [
    {
      title: "Total Revenue",
      value: "₹4,85,000",
      icon: IndianRupee,
      color: "text-green-600"
    },
    {
      title: "Total Orders",
      value: "950",
      icon: ShoppingCart,
      color: "text-blue-600"
    },
    {
      title: "Total Customers",
      value: "320",
      icon: Users,
      color: "text-purple-600"
    },
    {
      title: "Average Order Value",
      value: "₹510.53",
      icon: TrendingUp,
      color: "text-teal-600"
    }
  ];

  const monthlySales = [
    { month: "Jun", revenue: 45000 },
    { month: "Jul", revenue: 60000 },
    { month: "Aug", revenue: 75000 },
    { month: "Sep", revenue: 85000 },
    { month: "Oct", revenue: 100000 },
    { month: "Nov", revenue: 120000 }
  ];

  const categorySales = [
    {
      name: "Electronics",
      value: 45,
      color: "#0d9488"
    },
    {
      name: "Clothing",
      value: 25,
      color: "#3b82f6"
    },
    {
      name: "Groceries",
      value: 20,
      color: "#f59e0b"
    },
    {
      name: "Others",
      value: 10,
      color: "#8b5cf6"
    }
  ];

  return (
    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Analytics
      </h1>

      <p className="mt-2 text-slate-500">
        Visualize and analyze your processed datasets.
      </p>

      <p className="mt-3 text-xs text-slate-500">
        Demo sales data
      </p>

      {/* Analytics Statistics */}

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

      {/* Analytics Charts */}

      <div className="mt-6 grid grid-cols-1
      xl:grid-cols-3 gap-4">

        <div className="xl:col-span-2 min-w-0">
          <MonthlySalesChart data={monthlySales} />
        </div>

        <div className="min-w-0">
          <CategorySalesChart data={categorySales} />
        </div>

      </div>

    </div>
  );
}

export default Analytics;