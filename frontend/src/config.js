export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:3002";

export const FRONTEND_URL =
  import.meta.env.VITE_FRONTEND_URL || "http://localhost:5174";

export const DASHBOARD_URL =
  import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5173";

export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";

export const getFrontendRoute = (routePath) => {
  const base = FRONTEND_URL === "/" ? "" : FRONTEND_URL.replace(/\/+$/, "");
  const cleanPath = routePath.startsWith("/") ? routePath : `/${routePath}`;
  return `${base}${cleanPath}`;
};
