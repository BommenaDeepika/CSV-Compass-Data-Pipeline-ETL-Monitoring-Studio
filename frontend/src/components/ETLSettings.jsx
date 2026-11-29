import { Workflow } from "lucide-react";
import ToggleSwitch from "./ToggleSwitch";

function ETLSettings({ config, onConfigChange }) {

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center gap-2">

        <Workflow
          size={22}
          className="text-teal-600"
        />

        <h2 className="text-lg font-semibold text-slate-800">
          Default ETL Configuration
        </h2>

      </div>

      <p className="mt-2 text-sm text-slate-500">
        Configure default transformations for
        future pipeline executions.
      </p>

      <div className="mt-6 space-y-5">

        <ToggleSwitch
          label="Remove Duplicate Records"
          description="Remove repeated records from the dataset."
          checked={config.removeDuplicates}
          onChange={(value) =>
            onConfigChange("removeDuplicates", value)
          }
        />

        <ToggleSwitch
          label="Handle Missing Values"
          description="Apply a strategy to missing or null values."
          checked={config.handleMissingValues}
          onChange={(value) =>
            onConfigChange("handleMissingValues", value)
          }
        />

        {config.handleMissingValues && (

          <div className="bg-slate-50 p-4 rounded-lg">

            <label
              htmlFor="defaultMissingValueStrategy"
              className="text-sm font-medium text-slate-700"
            >
              Missing Value Strategy
            </label>

            <select
              id="defaultMissingValueStrategy"
              value={config.missingValueStrategy}
              onChange={(event) =>
                onConfigChange(
                  "missingValueStrategy",
                  event.target.value
                )
              }
              className="w-full mt-2 border border-slate-300
              rounded-lg px-3 py-2 bg-white text-sm"
            >

              <option value="drop">
                Remove rows
              </option>

              <option value="zero">
                Replace with zero
              </option>

              <option value="mean">
                Replace with mean
              </option>

              <option value="median">
                Replace with median
              </option>

              <option value="mode">
                Replace with mode
              </option>

            </select>

          </div>

        )}

        <ToggleSwitch
          label="Validate Data Types"
          description="Check values against expected data types."
          checked={config.validateDataTypes}
          onChange={(value) =>
            onConfigChange("validateDataTypes", value)
          }
        />

        <ToggleSwitch
          label="Trim Whitespace"
          description="Remove unnecessary spaces from text values."
          checked={config.trimWhitespace}
          onChange={(value) =>
            onConfigChange("trimWhitespace", value)
          }
        />

      </div>

    </div>
  );
}

export default ETLSettings;