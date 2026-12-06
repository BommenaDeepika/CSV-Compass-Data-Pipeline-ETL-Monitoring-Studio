import api from "./api";

// Execute the ETL pipeline for an uploaded CSV
export async function runPipeline(fileId, tableName, operations) {
  const response = await api.post(
    `/api/pipeline/run/${encodeURIComponent(fileId)}`,
    {
      table_name: tableName,
      operations: operations
    }
  );

  return response.data;
}