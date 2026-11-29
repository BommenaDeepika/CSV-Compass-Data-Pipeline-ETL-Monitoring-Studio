import { Server } from "lucide-react";
import api from "../services/api";

function BackendSettings() {

  const apiBaseUrl = api.defaults.baseURL;

  const inputClass =
    "w-full mt-2 border border-slate-200 " +
    "rounded-lg px-4 py-3 text-sm " +
    "bg-slate-50 text-slate-600";

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center gap-2">

        <Server
          size={22}
          className="text-teal-600"
        />

        <h2 className="text-lg font-semibold text-slate-800">
          Backend Connection
        </h2>

      </div>

      <p className="mt-2 text-sm text-slate-500">
        View backend API configuration and
        connection information.
      </p>

      <div className="mt-6 space-y-5">

        {/* API Base URL */}

        <div>

          <label
            htmlFor="apiBaseUrl"
            className="text-sm font-medium text-slate-700"
          >
            API Base URL
          </label>

          <input
            id="apiBaseUrl"
            type="text"
            value={apiBaseUrl || ""}
            readOnly
            className={inputClass}
          />

        </div>

        {/* Backend Framework */}

        <div>

          <label
            htmlFor="backendFramework"
            className="text-sm font-medium text-slate-700"
          >
            Backend Framework
          </label>

          <input
            id="backendFramework"
            type="text"
            value="FastAPI (Python)"
            readOnly
            className={inputClass}
          />

        </div>

        {/* Database */}

        <div>

          <label
            htmlFor="database"
            className="text-sm font-medium text-slate-700"
          >
            Database
          </label>

          <input
            id="database"
            type="text"
            value="PostgreSQL"
            readOnly
            className={inputClass}
          />

        </div>

        {/* Connection Status */}

        <div className="flex items-center justify-between
        border-t border-slate-200 pt-5">

          <span className="text-sm font-medium text-slate-700">
            Connection Status
          </span>

          <div className="flex items-center gap-2">

            <span className="w-2.5 h-2.5
            rounded-full bg-slate-400">
            </span>

            <span className="text-sm text-slate-500">
              Not Verified
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BackendSettings;