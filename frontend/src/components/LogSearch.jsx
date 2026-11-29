import { Search, X } from "lucide-react";

function LogSearch({ searchTerm, onSearchChange }) {

  return (
    <div className="relative w-full sm:max-w-md">

      <Search
        size={20}
        className="absolute left-3 top-1/2
        -translate-y-1/2 text-slate-400"
      />

      <input
        type="text"
        value={searchTerm}
        onChange={(event) =>
          onSearchChange(event.target.value)
        }
        placeholder="Search by Run ID or dataset..."
        aria-label="Search execution logs"
        className="w-full border border-slate-300
        rounded-lg py-3 pl-10 pr-10 text-sm
        bg-white outline-none focus:border-teal-500
        focus:ring-1 focus:ring-teal-500"
      />

      {searchTerm && (

        <button
          type="button"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2
          -translate-y-1/2 text-slate-500
          hover:text-red-600"
        >
          <X size={18} />
        </button>

      )}

    </div>
  );
}

export default LogSearch;