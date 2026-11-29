import { Settings } from "lucide-react";

function GeneralSettings({ settings, onSettingsChange }) {

  const inputClass =
    "w-full mt-2 border border-slate-300 rounded-lg " +
    "px-4 py-3 text-sm outline-none " +
    "focus:border-teal-500 focus:ring-1 focus:ring-teal-500";

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center gap-2">

        <Settings
          size={22}
          className="text-teal-600"
        />

        <h2 className="text-lg font-semibold text-slate-800">
          General Preferences
        </h2>

      </div>

      <p className="mt-2 text-sm text-slate-500">
        Manage your application and workspace preferences.
      </p>

      <div className="mt-6 space-y-5">

        {/* Application Name */}

        <div>

          <label
            htmlFor="applicationName"
            className="text-sm font-medium text-slate-700"
          >
            Application Name
          </label>

          <input
            id="applicationName"
            type="text"
            value={settings.applicationName}
            onChange={(event) =>
              onSettingsChange(
                "applicationName",
                event.target.value
              )
            }
            className={inputClass}
          />

        </div>

        {/* Workspace Name */}

        <div>

          <label
            htmlFor="workspaceName"
            className="text-sm font-medium text-slate-700"
          >
            Workspace Name
          </label>

          <input
            id="workspaceName"
            type="text"
            value={settings.workspaceName}
            onChange={(event) =>
              onSettingsChange(
                "workspaceName",
                event.target.value
              )
            }
            className={inputClass}
          />

        </div>

        {/* Timezone */}

        <div>

          <label
            htmlFor="timezone"
            className="text-sm font-medium text-slate-700"
          >
            Timezone
          </label>

          <select
            id="timezone"
            value={settings.timezone}
            onChange={(event) =>
              onSettingsChange(
                "timezone",
                event.target.value
              )
            }
            className={inputClass}
          >

            <option value="Asia/Kolkata">
              Asia/Kolkata
            </option>

            <option value="UTC">
              UTC
            </option>

            <option value="America/New_York">
              America/New_York
            </option>

            <option value="Europe/London">
              Europe/London
            </option>

          </select>

        </div>

      </div>

    </div>
  );
}

export default GeneralSettings;