import axios from "axios";

const API_BASE_URL = "http://localhost:3002";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

let csrfToken = null;

export const fetchCsrfToken = async () => {
  const res = await api.get("/api/auth/csrf-token");
  csrfToken = res.data.csrfToken;
  return csrfToken;
};

api.interceptors.request.use(async (config) => {
  const method = (config.method || "get").toLowerCase();
  if (["post", "put", "patch", "delete"].includes(method)) {
    if (!csrfToken) {
      await fetchCsrfToken();
    }
    config.headers["X-CSRF-Token"] = csrfToken;
  }
  return config;
});

export const clearCsrfToken = () => {
  csrfToken = null;
};

export default api;
