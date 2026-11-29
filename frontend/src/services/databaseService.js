import api from "./api";

// Retrieve all database tables

export async function getDatabaseTables() {

  const response = await api.get(
    "/api/tables"
  );

  return response.data;
}


// Retrieve database table preview

export async function getTablePreview(tableName) {

  const response = await api.get(
    `/api/tables/${encodeURIComponent(tableName)}/preview`
  );

  return response.data;
}