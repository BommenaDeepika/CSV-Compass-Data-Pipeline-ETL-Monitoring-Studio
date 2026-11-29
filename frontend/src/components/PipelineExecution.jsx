import { Workflow, Play } from "lucide-react";

function PipelineExecution({ selectedDataset, onRun }) {
  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center gap-2">

        <Workflow size={22} className="text-teal-600" />

        <h2 className="text-lg font-semibold text-slate-800">
          Pipeline Execution
        </h2>

      </div>

      <p className="mt-2 text-sm text-slate-500">
        Execute the configured ETL pipeline on your
        selected dataset.
      </p>

      <button
        type="button"
        onClick={onRun}
        disabled={!selectedDataset}
        className="mt-5 w-full flex items-center
        justify-center gap-2 bg-teal-600
        hover:bg-teal-700 text-white
        px-5 py-3 rounded-lg cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Play size={18} />

        Run Pipeline

      </button>

      {!selectedDataset && (
        <p className="mt-2 text-sm text-slate-500">
          Select a dataset to continue.
        </p>
      )}

    </div>
  );
}

export default PipelineExecution;