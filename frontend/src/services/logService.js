import api from "./api";

// Retrieve all pipeline execution logs

export async function getExecutionLogs() {

  const response = await api.get(
    "/api/logs"
  );

  return response.data;
}


// Retrieve specific execution details

export async function getExecutionDetails(runId) {

  const response = await api.get(
    `/api/logs/${encodeURIComponent(runId)}`
  );

  return response.data;
}