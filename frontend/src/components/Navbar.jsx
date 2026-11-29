
import { useLocation } from "react-router-dom";

import {
  Bell,
  UserCircle,
  Menu
} from "lucide-react";

import {
  DEFAULT_SETTINGS,
  STORAGE_KEYS
} from "../config/appConfig";

import { getStoredData } from "../utils/storage";

// Page Titles

const pageTitles = {
  "/": "Overview",
  "/data-sources": "Data Sources",
  "/pipeline": "ETL Pipeline",
  "/data-quality": "Data Quality",
  "/database-tables": "Database Tables",
  "/analytics": "Analytics",
  "/execution-logs": "Execution Logs",
  "/settings": "Settings"
};

// Retrieve saved workspace name

function loadWorkspaceName() {

  const settings = getStoredData(
    STORAGE_KEYS.SETTINGS,
    DEFAULT_SETTINGS
  );

  return settings?.workspaceName ||
    DEFAULT_SETTINGS.workspaceName;
}

function Navbar({ onMenuClick }) {

  const location = useLocation();

  const pageTitle =
    pageTitles[location.pathname] ||
    DEFAULT_SETTINGS.applicationName;

 const workspaceName = loadWorkspaceName();

  return (
    <header className="h-16 bg-white border-b
    border-slate-200 px-4 sm:px-6
    flex items-center justify-between gap-3">

      {/* Left Section */}

      <div className="flex items-center gap-3 min-w-0">

        {/* Mobile Hamburger Menu */}

        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          aria-controls="app-sidebar"
          className="lg:hidden text-slate-600
          hover:text-teal-600 shrink-0
          cursor-pointer"
        >

          <Menu size={25} />

        </button>

        {/* Current Page Title */}

        <h2 className="text-base sm:text-lg
        font-semibold text-slate-800 truncate">

          {pageTitle}

        </h2>

      </div>

      {/* Right Section */}

      <div className="flex items-center
      gap-3 sm:gap-5 shrink-0">

        {/* Notification Icon */}

        <button
          type="button"
          aria-label="Notifications"
          className="text-slate-500 hover:text-teal-600"
        >

          <Bell size={22} />

        </button>

        {/* Workspace Name */}

        <div className="flex items-center gap-2
        border-l border-slate-200 pl-3 sm:pl-5">

          <UserCircle
            size={28}
            className="text-teal-600 shrink-0"
          />

          <span className="hidden sm:block
          text-sm font-medium text-slate-700
          truncate max-w-40">

            {workspaceName}

          </span>

        </div>

      </div>

    </header>
  );
}

export default Navbar;