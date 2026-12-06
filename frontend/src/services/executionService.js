import api from "./api";

// Fetch real ETL execution history
export async function getExecutionHistory() {
  const response = await api.get("/api/executions/");
  return response.data;
}

// Fetch details for a particular execution
export async function getExecutionById(executionId) {
  const response = await api.get(
    `/api/executions/${encodeURIComponent(executionId)}`
  );
  return response.data;
}