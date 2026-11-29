import api from "./api";

// Retrieve data quality report

export async function getQualityReport(runId) {

  const response = await api.get(
    `/api/quality/${encodeURIComponent(runId)}`
  );

  return response.data;
}


// Retrieve rejected records

export async function getRejectedRecords(runId) {

  const response = await api.get(
    `/api/quality/${encodeURIComponent(runId)}/rejected-records`
  );

  return response.data;
}