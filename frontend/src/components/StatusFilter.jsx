import { ListFilter } from "lucide-react";

function StatusFilter({ selectedStatus, onStatusChange }) {

  return (
    <div className="relative w-full sm:w-48">

      <ListFilter
        size={18}
        className="absolute left-3 top-1/2
        -translate-y-1/2 text-slate-400
        pointer-events-none"
      />

      <select
        value={selectedStatus}
        onChange={(event) =>
          onStatusChange(event.target.value)
        }
        aria-label="Filter executions by status"
        className="w-full border border-slate-300
        rounded-lg py-3 pl-10 pr-3 text-sm
        bg-white text-slate-700 outline-none
        focus:border-teal-500 focus:ring-1
        focus:ring-teal-500 cursor-pointer"
      >

        <option value="All">All Status</option>

        <option value="Success">Success</option>

        <option value="Failed">Failed</option>

        <option value="Running">Running</option>

      </select>

    </div>
  );
}

export default StatusFilter;