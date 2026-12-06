import { useEffect, useState } from "react";

import StatCard from "../components/StatCard";
import DatabaseTableList from "../components/DatabaseTableList";

import {
  Database,
  Layers,
  CircleCheck
} from "lucide-react";

import { getDatabaseTables } from "../services/databaseTableService";

function DatabaseTables() {

  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchTables() {

      try {
        setLoading(true);
        setError("");

        const data = await getDatabaseTables();

        setTables(data.tables || []);

      } catch (err) {

        setError(
          err.response?.data?.detail ||
          "Failed to fetch database tables."
        );

      } finally {
        setLoading(false);
      }
    }

    fetchTables();

  }, []);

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
        (total, table) => total + Number(table.records || 0),
        0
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
        Explore processed datasets stored in SQLite.
      </p>

      {/* Loading State */}

      {loading && (
        <div className="mt-6 text-slate-500">
          Loading database tables...
        </div>
      )}

      {/* Error State */}

      {!loading && error && (
        <div className="mt-6 rounded-lg border border-red-200
        bg-red-50 p-4 text-red-600">
          {error}
        </div>
      )}

      {/* Statistics */}

      {!loading && !error && (
        <>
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

          {/* Database Tables */}

          <div className="mt-6">

            <DatabaseTableList tables={tables} />

          </div>
        </>
      )}

    </div>
  );
}

export default DatabaseTables;