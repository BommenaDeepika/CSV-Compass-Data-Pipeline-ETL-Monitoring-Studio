import { NavLink } from "react-router-dom";

import {
  Database,
  LayoutDashboard,
  FileSpreadsheet,
  Workflow,
  ShieldCheck,
  Table2,
  ChartNoAxesCombined,
  History,
  Settings,
  X
} from "lucide-react";

import {
  DEFAULT_SETTINGS,
  STORAGE_KEYS
} from "../config/appConfig";

import { getStoredData } from "../utils/storage";

// Navigation Menu

const menuItems = [
  {
    name: "Overview",
    path: "/",
    icon: LayoutDashboard
  },
  {
    name: "Data Sources",
    path: "/data-sources",
    icon: FileSpreadsheet
  },
  {
    name: "ETL Pipeline",
    path: "/pipeline",
    icon: Workflow
  },
  {
    name: "Data Quality",
    path: "/data-quality",
    icon: ShieldCheck
  },
  {
    name: "Database Tables",
    path: "/database-tables",
    icon: Table2
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: ChartNoAxesCombined
  },
  {
    name: "Execution Logs",
    path: "/execution-logs",
    icon: History
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings
  }
];

// Retrieve saved application name

function loadApplicationName() {

  const settings = getStoredData(
    STORAGE_KEYS.SETTINGS,
    DEFAULT_SETTINGS
  );

  return settings?.applicationName ||
    DEFAULT_SETTINGS.applicationName;
}

function Sidebar({ sidebarOpen, onClose }) {

  const applicationName = loadApplicationName();
  return (
    <>

      {/* Mobile Overlay */}

      {sidebarOpen && (

        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/50
          z-40 lg:hidden"
          aria-hidden="true"
        />

      )}

      {/* Sidebar */}

      <aside
        id="app-sidebar"
        className={`
          fixed top-0 left-0 z-50
          h-dvh w-64 shrink-0
          bg-slate-900 text-white
          flex flex-col
          transition-transform duration-300
          lg:static lg:h-full lg:translate-x-0
          ${
            sidebarOpen
              ? "translate-x-0 visible"
              : "-translate-x-full invisible lg:visible"
          }
        `}
      >

        {/* Application Branding */}

        <div className="h-20 shrink-0 px-5
        flex items-center gap-3
        border-b border-slate-700">

          <div className="bg-teal-600 p-2
          rounded-lg shrink-0">

            <Database size={26} />

          </div>

          <div className="min-w-0 flex-1">

            <h1
              title={applicationName}
              className="text-lg font-bold truncate"
            >

              {applicationName}

            </h1>

            <p className="text-xs text-slate-400">
              ETL Data Studio
            </p>

          </div>

          {/* Mobile Close Button */}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="lg:hidden text-slate-300
            hover:text-white cursor-pointer"
          >

            <X size={22} />

          </button>

        </div>

        {/* Navigation Menu */}

        <nav className="mt-5 px-3 space-y-2
        flex-1 min-h-0 overflow-y-auto">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (

              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3
                  rounded-lg text-sm font-medium
                  transition
                  ${
                    isActive
                      ? "bg-teal-600 text-white"
                      : "text-slate-300 hover:bg-slate-800"
                  }`
                }
              >

                <Icon size={20} className="shrink-0" />

                {item.name}

              </NavLink>

            );
          })}

        </nav>

      </aside>

    </>
  );
}

export default Sidebar;