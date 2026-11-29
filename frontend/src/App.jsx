import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Overview from "./pages/Overview";
import DataSources from "./pages/DataSources";
import Pipeline from "./pages/Pipeline";
import DataQuality from "./pages/DataQuality";
import DatabaseTables from "./pages/DatabaseTables";
import Analytics from "./pages/Analytics";
import ExecutionLogs from "./pages/ExecutionLogs";
import Settings from "./pages/Settings";

function App() {
  return (
    <Layout>
      <Routes>

        <Route path="/" element={<Overview />} />

        <Route path="/data-sources" element={<DataSources />} />

        <Route path="/pipeline" element={<Pipeline />} />

        <Route path="/data-quality" element={<DataQuality />} />

        <Route path="/database-tables" element={<DatabaseTables />} />

        <Route path="/analytics" element={<Analytics />} />

        <Route path="/execution-logs" element={<ExecutionLogs />} />

        <Route path="/settings" element={<Settings />} />

        <Route path="*" element={<h1>Page not found</h1>} />

      </Routes>
    </Layout>
  );
}

export default App;