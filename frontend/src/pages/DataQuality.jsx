import QualityScore from "../components/QualityScore";
import StatCard from "../components/StatCard";
import ValidationIssues from "../components/ValidationIssues";
import RejectedRecords from "../components/RejectedRecords";

import {
  Database,
  CircleCheck,
  CircleX,
  Copy,
  TriangleAlert,
  FileWarning
} from "lucide-react";

function DataQuality() {

  const qualityScore = 95;

  const stats = [
    {
      title: "Total Records",
      value: "1,000",
      icon: Database,
      color: "text-blue-600"
    },
    {
      title: "Valid Records",
      value: "950",
      icon: CircleCheck,
      color: "text-green-600"
    },
    {
      title: "Invalid Records",
      value: "50",
      icon: CircleX,
      color: "text-red-600"
    },
    {
      title: "Duplicate Records",
      value: "20",
      icon: Copy,
      color: "text-purple-600"
    },
    {
      title: "Missing Values",
      value: "25",
      icon: TriangleAlert,
      color: "text-yellow-600"
    },
    {
      title: "Data Type Errors",
      value: "5",
      icon: FileWarning,
      color: "text-red-600"
    }
  ];

  const issues = [
    {
      id: 1,
      issue: "Duplicate Records",
      count: 20,
      severity: "Medium",
      status: "Removed"
    },
    {
      id: 2,
      issue: "Missing Values",
      count: 25,
      severity: "High",
      status: "Handled"
    },
    {
      id: 3,
      issue: "Data Type Errors",
      count: 5,
      severity: "High",
      status: "Rejected"
    }
  ];

  const rejectedRecords = [
    {
      id: 1,
      rowNumber: 12,
      column: "salary",
      invalidValue: "abc",
      reason: "Invalid numeric value"
    },
    {
      id: 2,
      rowNumber: 28,
      column: "email",
      invalidValue: "Empty",
      reason: "Missing required value"
    },
    {
      id: 3,
      rowNumber: 45,
      column: "age",
      invalidValue: "-5",
      reason: "Invalid age"
    }
  ];

  return (
    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Data Quality
      </h1>

      <p className="mt-2 text-slate-500">
        Monitor dataset quality and validation results.
      </p>

      <p className="mt-3 text-xs text-slate-500">
        Demo data
      </p>

      {/* Quality Score */}

      <div className="mt-6">
        <QualityScore score={qualityScore} />
      </div>

      {/* Quality Statistics */}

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

      {/* Validation Issues */}

      <div className="mt-6">
        <ValidationIssues issues={issues} />
      </div>

      {/* Rejected Records */}

      <div className="mt-6">
        <RejectedRecords records={rejectedRecords} />
      </div>

    </div>
  );
}

export default DataQuality;