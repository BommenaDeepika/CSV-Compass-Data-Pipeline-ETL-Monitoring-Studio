import api from "./api";

// Execute ETL pipeline

export async function runPipeline(payload) {

  const response = await api.post(
    "/api/pipelines/run",
    payload
  );

  return response.data;
}


// Retrieve pipeline execution status

export async function getPipelineStatus(runId) {

  const response = await api.get(
    `/api/pipelines/${encodeURIComponent(runId)}/status`
  );

  return response.data;
}


// Retrieve pipeline execution results

export async function getPipelineResults(runId) {

  const response = await api.get(
    `/api/pipelines/${encodeURIComponent(runId)}/results`
  );

  return response.data;
}