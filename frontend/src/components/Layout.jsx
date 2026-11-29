import { useState } from "react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleOpenSidebar() {
    setSidebarOpen(true);
  }

  function handleCloseSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">

      {/* Fixed Sidebar Section */}

      <Sidebar
        sidebarOpen={sidebarOpen}
        onClose={handleCloseSidebar}
      />

      {/* Right Side Section */}

      <div className="flex-1 min-w-0 min-h-0
      flex flex-col">

        {/* Fixed Navbar */}

        <div className="shrink-0">

          <Navbar
            onMenuClick={handleOpenSidebar}
          />

        </div>

        {/* Scrollable Main Content */}

        <main className="flex-1 min-h-0
        overflow-y-auto p-4 sm:p-6">

          {children}

        </main>

      </div>

    </div>
  );
}

export default Layout;