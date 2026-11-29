import { useState } from "react";

import {
  Save,
  CircleCheck,
  RotateCcw
} from "lucide-react";

import GeneralSettings from "../components/GeneralSettings";
import ETLSettings from "../components/ETLSettings";
import BackendSettings from "../components/BackendSettings";

import {
  DEFAULT_SETTINGS,
  DEFAULT_ETL_CONFIG,
  STORAGE_KEYS
} from "../config/appConfig";

import {
  getStoredData,
  setStoredData,
  removeStoredData
} from "../utils/storage";

function Settings() {

  // Load General Settings

  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...getStoredData(STORAGE_KEYS.SETTINGS, {})
  }));

  // Load ETL Configuration

  const [config, setConfig] = useState(() => ({
    ...DEFAULT_ETL_CONFIG,
    ...getStoredData(STORAGE_KEYS.ETL_CONFIG, {})
  }));

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Update General Settings

  function handleSettingsChange(key, value) {

    setSettings((previousSettings) => ({
      ...previousSettings,
      [key]: value
    }));

    setSuccess("");
    setError("");

  }

  // Update ETL Configuration

  function handleConfigChange(key, value) {

    setConfig((previousConfig) => ({
      ...previousConfig,
      [key]: value
    }));

    setSuccess("");
    setError("");

  }

  // Save Settings

  function handleSaveSettings() {

    setSuccess("");
    setError("");

    if (
      !settings.applicationName.trim() ||
      !settings.workspaceName.trim()
    ) {

      setError(
        "Application and workspace names are required."
      );

      return;
    }

    const settingsSaved = setStoredData(
      STORAGE_KEYS.SETTINGS,
      settings
    );

    const configSaved = setStoredData(
      STORAGE_KEYS.ETL_CONFIG,
      config
    );

    if (settingsSaved && configSaved) {

      setSuccess("Settings saved successfully!");

    } else {

      setError("Unable to save all settings.");

    }
  }

  // Reset Settings

  function handleResetSettings() {

    const confirmed = window.confirm(
      "Are you sure you want to restore default settings?"
    );

    if (!confirmed) return;

    setSuccess("");
    setError("");

    const settingsRemoved = removeStoredData(
      STORAGE_KEYS.SETTINGS
    );

    const configRemoved = removeStoredData(
      STORAGE_KEYS.ETL_CONFIG
    );

    if (settingsRemoved && configRemoved) {

      setSettings({ ...DEFAULT_SETTINGS });

      setConfig({ ...DEFAULT_ETL_CONFIG });

      setSuccess("Default settings restored successfully!");

    } else {

      setError("Unable to reset all settings.");

    }
  }

  return (
    <div>

      {/* Page Heading */}

      <h1 className="text-2xl font-bold text-slate-800">
        Settings
      </h1>

      <p className="mt-2 text-slate-500">
        Manage application preferences and configurations.
      </p>

      {/* General Preferences */}

      <div className="mt-6">

        <GeneralSettings
          settings={settings}
          onSettingsChange={handleSettingsChange}
        />

      </div>

      {/* Default ETL Configuration */}

      <div className="mt-6">

        <ETLSettings
          config={config}
          onConfigChange={handleConfigChange}
        />

      </div>

      {/* Backend Connection */}

      <div className="mt-6">

        <BackendSettings />

      </div>

      {/* Success Message */}

      {success && (

        <div
          role="status"
          className="mt-6 flex items-center gap-2
          bg-green-50 border border-green-200
          text-green-700 rounded-lg p-4"
        >

          <CircleCheck size={20} />

          {success}

        </div>

      )}

      {/* Error Message */}

      {error && (

        <div
          role="alert"
          className="mt-6 bg-red-50 border
          border-red-200 text-red-700 rounded-lg p-4"
        >

          {error}

        </div>

      )}

      {/* Action Buttons */}

      <div className="mt-6 flex flex-wrap
      justify-end gap-3">

        <button
          type="button"
          onClick={handleResetSettings}
          className="flex items-center gap-2
          bg-white border border-slate-300
          hover:bg-slate-100 text-slate-700
          px-5 py-3 rounded-lg font-medium
          cursor-pointer transition"
        >

          <RotateCcw size={20} />

          Reset Settings

        </button>

        <button
          type="button"
          onClick={handleSaveSettings}
          className="flex items-center gap-2
          bg-teal-600 hover:bg-teal-700
          text-white px-5 py-3 rounded-lg
          font-medium cursor-pointer transition"
        >

          <Save size={20} />

          Save Settings

        </button>

      </div>

    </div>
  );
}

export default Settings;