import StatCard from "../components/StatCard";
import DatabaseTableList from "../components/DatabaseTableList";

import {
  Database,
  Layers,
  CircleCheck
} from "lucide-react";

function DatabaseTables() {

  const tables = [
    {
      id: 1,
      name: "sales_cleaned",
      records: 950,
      columns: 5,
      createdDate: "2026-11-28T04:30:00Z",
      status: "Loaded"
    },
    {
      id: 2,
      name: "customers_cleaned",
      records: 800,
      columns: 6,
      createdDate: "2026-11-28T06:30:00Z",
      status: "Loaded"
    },
    {
      id: 3,
      name: "orders_cleaned",
      records: 700,
      columns: 8,
      createdDate: "2026-11-29T05:30:00Z",
      status: "Loaded"
    }
  ];

  const stats = [
    {
      title: "Total Tables",
      value: tables.length,
      icon: Database,
      color: "text-blue-600"
    },
    {
      title: "Total Stored Records",
      value: tables.reduce(
        (total, table) => total + table.records, 0
      ).toLocaleString("en-IN"),
      icon: Layers,
      color: "text-teal-600"
    },
    {
      title: "Successfully Loaded Tables",
      value: tables.filter(
        (table) => table.status === "Loaded"
      ).length,
      icon: CircleCheck,
      color: "text-green-600"
    }
  ];

  return (
    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Database Tables
      </h1>

      <p className="mt-2 text-slate-500">
        Explore processed datasets stored in PostgreSQL.
      </p>

      <p className="mt-3 text-xs text-slate-500">
        Demo data
      </p>

      {/* Database Statistics */}

      <div className="mt-6 grid grid-cols-1
      sm:grid-cols-2 xl:grid-cols-3 gap-4">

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

      {/* Available Database Tables */}

      <div className="mt-6">

        <DatabaseTableList tables={tables} />

      </div>

    </div>
  );
}

export default DatabaseTables;