import api from "./api";

export async function getDatabaseTables() {
  const response = await api.get("/api/tables/");
  return response.data;
}

export async function getTableData(tableName) {
  const response = await api.get(
    `/api/tables/${encodeURIComponent(tableName)}`
  );
  return response.data;
}

export async function getTableSchema(tableName) {
  const response = await api.get(
    `/api/tables/${encodeURIComponent(tableName)}/schema`
  );
  return response.data;
}