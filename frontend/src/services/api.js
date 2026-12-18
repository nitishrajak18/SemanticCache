import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const sendQuery = async (question) => {
  const response = await api.post("/query", {
    question,
  });

  return response.data;
};

// Get cached records
export const getCacheRecords = async (limit = 100, offset = 0) => {
  const response = await api.get("/cache", {
    params: { limit, offset },
  });

  return response.data;
};

// Clear entire cache
export const clearCache = async () => {
  const response = await api.delete("/cache");
  return response.data;
};

export default api;