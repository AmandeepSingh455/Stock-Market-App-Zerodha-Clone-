import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getFrontendRoute } from "../config";

const LOGIN_URL = getFrontendRoute("/login");

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      window.location.replace(LOGIN_URL);
    }
  }, [isLoading, isAuthenticated]);

  if (isLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "rgb(71, 71, 71)",
          fontSize: "0.95rem",
        }}
      >
        Checking authentication...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          color: "rgb(71, 71, 71)",
          fontSize: "0.95rem",
        }}
      >
        <p>Please log in to access the dashboard.</p>
        <a href={LOGIN_URL} className="btn btn-blue">
          Go to Login
        </a>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
