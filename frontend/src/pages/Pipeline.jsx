import { useState, useRef, useEffect } from "react";

import DatasetSelector from "../components/DatasetSelector";
import TransformationConfig from "../components/TransformationConfig";
import PipelineExecution from "../components/PipelineExecution";
import PipelineStatus from "../components/PipelineStatus";
import PipelineResults from "../components/PipelineResults";

import {
  DEFAULT_ETL_CONFIG,
  STORAGE_KEYS
} from "../config/appConfig";

import { getStoredData } from "../utils/storage";

function Pipeline() {

  const [selectedDataset, setSelectedDataset] = useState("");
  const [status, setStatus] = useState("idle");
  const [results, setResults] = useState(null);

  // Load saved ETL configuration

  const [config, setConfig] = useState(() => ({
    ...DEFAULT_ETL_CONFIG,
    ...getStoredData(STORAGE_KEYS.ETL_CONFIG, {})
  }));

  const timerRef = useRef(null);

  useEffect(() => {

    return () => clearTimeout(timerRef.current);

  }, []);

  // Sample Datasets

  const datasets = [
    { id: "1", name: "sales.csv" },
    { id: "2", name: "customers.csv" },
    { id: "3", name: "orders.csv" }
  ];

  // Dataset Selection

  function handleDatasetChange(value) {

    setSelectedDataset(value);
    setStatus("idle");
    setResults(null);

  }

  // Transformation Configuration

  function handleConfigChange(key, value) {

    setConfig((previousConfig) => ({
      ...previousConfig,
      [key]: value
    }));

    setStatus("idle");
    setResults(null);

  }

  // Run Pipeline

  function handleRunPipeline() {

    if (!selectedDataset || status === "running") {
      return;
    }

    const payload = {
      dataset_id: selectedDataset,

      transformations: {
        ...config,

        missingValueStrategy: config.handleMissingValues
          ? config.missingValueStrategy
          : null
      }
    };

    console.log("Pipeline request:", payload);

    setStatus("running");
    setResults(null);

    // Simulated Pipeline Execution

    timerRef.current = setTimeout(() => {

      setResults({
        totalRecords: 1000,
        successfulRecords: 950,
        rejectedRecords: 50,
        duration: "3s"
      });

      setStatus("success");

    }, 3000);

  }

  return (
    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        ETL Pipeline
      </h1>

      <p className="mt-2 text-slate-500">
        Configure and execute ETL transformations.
      </p>

      <p className="mt-3 text-xs text-slate-500">
        Demo datasets and simulated execution
      </p>

      <fieldset
        disabled={status === "running"}
        className="min-w-0"
      >

        {/* Dataset Selection */}

        <div className="mt-6">

          <DatasetSelector
            datasets={datasets}
            selectedDataset={selectedDataset}
            onDatasetChange={handleDatasetChange}
          />

        </div>

        {/* Transformation Configuration */}

        <div className="mt-6">

          <TransformationConfig
            config={config}
            onConfigChange={handleConfigChange}
          />

        </div>

        {/* Pipeline Execution */}

        <div className="mt-6">

          <PipelineExecution
            selectedDataset={selectedDataset}
            onRun={handleRunPipeline}
          />

        </div>

      </fieldset>

      {/* Pipeline Status */}

      <div className="mt-6">

        <PipelineStatus status={status} />

      </div>

      {/* Pipeline Results */}

      {status === "success" && results && (

        <div className="mt-6">

          <PipelineResults results={results} />

        </div>

      )}

    </div>
  );
}

export default Pipeline;