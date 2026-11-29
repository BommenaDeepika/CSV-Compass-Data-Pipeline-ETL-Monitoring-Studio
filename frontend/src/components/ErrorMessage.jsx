import { AlertCircle } from "lucide-react";

function ErrorMessage({
  message = "Something went wrong.",
  onRetry
}) {
  return (
    <div className="bg-red-50 border border-red-200
    rounded-xl p-6 text-center">

      <AlertCircle
        size={32}
        className="text-red-600 mx-auto"
      />

      <p className="mt-3 font-medium text-red-700">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-4 py-2 bg-red-600
          text-white rounded-lg hover:bg-red-700
          cursor-pointer"
        >
          Try Again
        </button>
      )}

    </div>
  );
}

export default ErrorMessage;