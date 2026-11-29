import { Settings2 } from "lucide-react";
import ToggleSwitch from "./ToggleSwitch";

function TransformationConfig({ config, onConfigChange }) {

  return (
    <div className="bg-white border border-slate-200
    rounded-xl p-5 shadow-sm">

      <div className="flex items-center gap-2">

        <Settings2
          size={22}
          className="text-teal-600"
        />

        <h2 className="text-lg font-semibold text-slate-800">
          Transformation Configuration
        </h2>

      </div>

      <p className="mt-2 text-sm text-slate-500">
        Configure the transformations to apply to your dataset.
      </p>

      <div className="mt-3">

        <ToggleSwitch
          label="Remove Duplicates"
          description="Remove duplicate records from the dataset."
          checked={config.removeDuplicates}
          onChange={(value) =>
            onConfigChange("removeDuplicates", value)
          }
        />

        <ToggleSwitch
          label="Handle Missing Values"
          description="Handle missing or null values."
          checked={config.handleMissingValues}
          onChange={(value) =>
            onConfigChange("handleMissingValues", value)
          }
        />

        {/* Missing Value Strategy */}

        {config.handleMissingValues && (

          <div className="bg-slate-50 rounded-lg p-4 my-3">

            <label
              htmlFor="missingStrategy"
              className="block text-sm font-medium
              text-slate-700 mb-2"
            >
              Missing Value Strategy
            </label>

            <select
              id="missingStrategy"
              value={config.missingValueStrategy}
              onChange={(event) =>
                onConfigChange(
                  "missingValueStrategy",
                  event.target.value
                )
              }
              className="w-full border border-slate-300
              bg-white rounded-lg px-4 py-3
              focus:outline-none focus:ring-2
              focus:ring-teal-500"
            >

              <option value="drop">
                Remove rows with missing values
              </option>

              <option value="zero">
                Fill with zero
              </option>

              <option value="mean">
                Fill with mean
              </option>

              <option value="median">
                Fill with median
              </option>

              <option value="mode">
                Fill with mode
              </option>

            </select>

          </div>

        )}

        <ToggleSwitch
          label="Data Type Validation"
          description="Validate column data types."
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

export default TransformationConfig;