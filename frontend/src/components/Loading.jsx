import { LoaderCircle } from "lucide-react";

function Loading({ message = "Loading data..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16">

      <LoaderCircle
        size={36}
        className="animate-spin text-teal-600"
      />

      <p className="mt-4 text-sm text-slate-500">
        {message}
      </p>

    </div>
  );
}

export default Loading;