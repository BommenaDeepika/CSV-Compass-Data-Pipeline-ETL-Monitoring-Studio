
import { useState, useEffect } from "react";

import UploadArea from "../components/UploadArea";
import DatasetTable from "../components/DatasetTable";

function DataSources() {

  // Load saved datasets when the page opens
  const [datasets, setDatasets] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("csvCompassDatasets")
      ) || [];
    } catch {
      return [];
    }
  });

  const [previewDataset, setPreviewDataset] = useState(null);

  // Save datasets whenever the state changes
  useEffect(() => {
    localStorage.setItem(
      "csvCompassDatasets",
      JSON.stringify(datasets)
    );
  }, [datasets]);

  // Handle successful backend upload
  function handleUploadSuccess(response, file) {

    const newDataset = {
      id: response.file_id,
      name: response.filename || file.name,
      size: `${file.size} bytes`,
      uploadedDate: new Date().toISOString(),
      status: "Uploaded",
      rows: response.rows,
      columns: response.columns,
      preview: response.preview
    };

    setDatasets((previousDatasets) => {

      // Avoid adding the same dataset twice
      const exists = previousDatasets.some(
        (dataset) => dataset.id === response.file_id
      );

      if (exists) {
        return previousDatasets;
      }

      return [
        ...previousDatasets,
        newDataset
      ];
    });
  }

  // Open CSV preview
  function handlePreview(fileId) {

    const dataset = datasets.find(
      (item) => item.id === fileId
    );

    if (dataset) {
      setPreviewDataset(dataset);
    }
  }

  return (
    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Data Sources
      </h1>

      <p className="mt-2 text-slate-500">
        Upload and manage your CSV datasets.
      </p>

      {/* Upload Section */}

      <div className="mt-6">
        <UploadArea
          onUploadSuccess={handleUploadSuccess}
        />
      </div>

      {/* Uploaded Datasets */}

      <div className="mt-6">
        <DatasetTable
          datasets={datasets}
          onPreview={handlePreview}
        />
      </div>

      {/* CSV Preview Modal */}

      {previewDataset && (

        <div className="fixed inset-0 z-50 bg-black/50
        flex items-center justify-center p-4">

          <div className="bg-white rounded-xl shadow-xl
          w-full max-w-5xl max-h-[85vh] overflow-hidden">

            {/* Modal Header */}

            <div className="flex items-center justify-between
            border-b border-slate-200 p-5">

              <div>

                <h2 className="text-lg font-semibold
                text-slate-800">
                  CSV Preview
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  {previewDataset.name}
                </p>

              </div>

              <button
                type="button"
                onClick={() => setPreviewDataset(null)}
                className="text-slate-500 hover:text-red-600
                text-xl font-bold"
              >
                ×
              </button>

            </div>

            {/* Modal Body */}

            <div className="p-5 overflow-auto">

              <div className="flex flex-wrap gap-4 mb-4
              text-sm text-slate-600">

                <span>
                  <strong>Rows:</strong>{" "}
                  {previewDataset.rows}
                </span>

                <span>
                  <strong>Columns:</strong>{" "}
                  {previewDataset.columns?.length || 0}
                </span>

              </div>

              {/* Preview Table */}

              {previewDataset.preview?.length > 0 ? (

                <div className="overflow-auto border
                border-slate-200 rounded-lg">

                  <table className="min-w-full text-sm
                  text-left">

                    <thead className="bg-slate-50">

                      <tr>

                        {previewDataset.columns.map(
                          (column, index) => (

                            <th
                              key={index}
                              className="px-4 py-3
                              font-semibold text-slate-700
                              border-b"
                            >
                              {column}
                            </th>

                          )
                        )}

                      </tr>

                    </thead>

                    <tbody>

                      {previewDataset.preview.map(
                        (row, rowIndex) => (

                          <tr
                            key={rowIndex}
                            className="border-b
                            hover:bg-slate-50"
                          >

                            {previewDataset.columns.map(
                              (column, columnIndex) => (

                                <td
                                  key={columnIndex}
                                  className="px-4 py-3
                                  text-slate-600"
                                >
                                  {row[column] == null ||
                                   Number.isNaN(row[column])
                                    ? "-"
                                    : String(row[column])}
                                </td>

                              )
                            )}

                          </tr>

                        )
                      )}

                    </tbody>

                  </table>

                </div>

              ) : (

                <p className="text-center text-slate-500
                p-6">
                  No preview data available.
                </p>

              )}

            </div>

            {/* Modal Footer */}

            <div className="border-t border-slate-200
            p-4 flex justify-end">

              <button
                type="button"
                onClick={() => setPreviewDataset(null)}
                className="bg-teal-600 hover:bg-teal-700
                text-white px-4 py-2 rounded-lg"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default DataSources;
