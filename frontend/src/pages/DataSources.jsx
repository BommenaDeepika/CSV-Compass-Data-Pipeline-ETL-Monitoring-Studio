import { useState } from "react";

import UploadArea from "../components/UploadArea";
import DatasetTable from "../components/DatasetTable";

function DataSources() {

  const [datasets, setDatasets] = useState([]);

  function handleUploadSuccess(file) {

    const newDataset = {
      id: crypto.randomUUID(),
      name: file.name,
      size: `${file.size} bytes`,
      uploadedDate: new Date().toISOString(),
      status: "Demo uploaded"
    };

    setDatasets((previousDatasets) => [
      ...previousDatasets,
      newDataset
    ]);

  }

  return (
    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Data Sources
      </h1>

      <p className="mt-2 text-slate-500">
        Upload and manage your CSV datasets.
      </p>

      <div className="mt-6">

        <UploadArea
          onUploadSuccess={handleUploadSuccess}
        />

      </div>

      <div className="mt-6">

        <DatasetTable datasets={datasets} />

      </div>

    </div>
  );
}

export default DataSources;