import api from "./api";

// Retrieve all uploaded datasets

export async function getDatasets() {

  const response = await api.get("/api/sources");

  return response.data;
}


// Upload CSV dataset

export async function uploadDataset(file, onProgress) {

  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post(
    "/api/sources/upload",
    formData,
    {
      onUploadProgress: (event) => {

        if (event.total && onProgress) {

          const percentage = Math.round(
            (event.loaded * 100) / event.total
          );

          onProgress(percentage);
        }
      }
    }
  );

  return response.data;
}


// Retrieve dataset preview

export async function getDatasetPreview(datasetId) {

  const response = await api.get(
    `/api/sources/${encodeURIComponent(datasetId)}/preview`
  );

  return response.data;
}


// Delete a dataset

export async function deleteDataset(datasetId) {

  const response = await api.delete(
    `/api/sources/${encodeURIComponent(datasetId)}`
  );

  return response.data;
}