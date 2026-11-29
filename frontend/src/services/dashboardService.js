import api from "./api";

// Retrieve dashboard overview

export async function getDashboardOverview() {

  const response = await api.get(
    "/api/dashboard/overview"
  );

  return response.data;
}