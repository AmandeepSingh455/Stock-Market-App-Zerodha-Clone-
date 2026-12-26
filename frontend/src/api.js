import axios from "axios";
import { API_URL } from "./config";

const api = axios.create({
  baseURL: API_URL,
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
