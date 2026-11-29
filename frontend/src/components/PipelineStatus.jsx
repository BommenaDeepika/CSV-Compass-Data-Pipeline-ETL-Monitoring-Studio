import {
  Clock,
  LoaderCircle,
  CircleCheck,
  CircleX
} from "lucide-react";

function PipelineStatus({ status }) {

  if (status === "idle") {
    return (
      <div className="bg-slate-50 border border-slate-200
      rounded-lg p-5 text-center">

        <Clock
          size={30}
          className="text-slate-500 mx-auto"
        />

        <p className="mt-3 text-slate-600">
          Ready to execute pipeline
        </p>

      </div>
    );
  }

  if (status === "running") {
    return (
      <div className="bg-blue-50 border border-blue-200
      rounded-lg p-5 text-center">

        <LoaderCircle
          size={32}
          className="text-blue-600 animate-spin mx-auto"
        />

        <p className="mt-3 font-medium text-blue-700">
          Pipeline is running...
        </p>

        <p className="mt-1 text-sm text-blue-600">
          Processing your selected dataset
        </p>

      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="bg-green-50 border border-green-200
      rounded-lg p-5 text-center">

        <CircleCheck
          size={32}
          className="text-green-600 mx-auto"
        />

        <p className="mt-3 font-medium text-green-700">
          Demo pipeline completed successfully!
        </p>

      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="bg-red-50 border border-red-200
      rounded-lg p-5 text-center">

        <CircleX
          size={32}
          className="text-red-600 mx-auto"
        />

        <p className="mt-3 font-medium text-red-700">
          Pipeline execution failed.
        </p>

      </div>
    );
  }

  return null;
}

export default PipelineStatus;