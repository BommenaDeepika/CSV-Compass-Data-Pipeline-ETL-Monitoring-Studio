import api from "./api";

// Retrieve analytics summary

export async function getAnalyticsSummary(datasetId) {

  const response = await api.get(
    "/api/analytics/summary",
    {
      params: {
        dataset_id: datasetId
      }
    }
  );

  return response.data;
}


// Retrieve monthly sales

export async function getMonthlySales(datasetId) {

  const response = await api.get(
    "/api/analytics/monthly-sales",
    {
      params: {
        dataset_id: datasetId
      }
    }
  );

  return response.data;
}


// Retrieve sales by category

export async function getCategorySales(datasetId) {

  const response = await api.get(
    "/api/analytics/category-sales",
    {
      params: {
        dataset_id: datasetId
      }
    }
  );

  return response.data;
}