import { Database } from "lucide-react";

function DatasetSelector({
  datasets,
  selectedDataset,
  onDatasetChange
}) {
  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center gap-2">

        <Database size={22} className="text-teal-600" />

        <h2 className="text-lg font-semibold text-slate-800">
          Select Dataset
        </h2>

      </div>

      <p className="mt-2 text-sm text-slate-500">
        Choose a dataset to process.
      </p>

      <select
        value={selectedDataset}
        onChange={(event) =>
          onDatasetChange(event.target.value)
        }
        className="mt-5 w-full border border-slate-300
        rounded-lg px-4 py-3 bg-white
        focus:outline-none focus:ring-2
        focus:ring-teal-500"
      >

        <option value="">
          Select a dataset
        </option>

        {datasets.map((dataset) => (
          <option key={dataset.id} value={dataset.id}>
            {dataset.name}
          </option>
        ))}

      </select>

    </div>
  );
}

export default DatasetSelector;