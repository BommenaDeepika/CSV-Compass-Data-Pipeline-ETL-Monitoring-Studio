import api from "./api";

// Retrieve dataset profiling report

export async function getProfilingReport(fileId) {

  const response = await api.get(
    `/api/profiling/${encodeURIComponent(fileId)}`
  );

  return response.data;
}