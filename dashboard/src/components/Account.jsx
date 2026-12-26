import React from "react";
import { useAuth } from "../context/AuthContext";
import { FRONTEND_URL } from "../config";

const Account = () => {
  const { user, logout } = useAuth();

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  return (
    <>
      <h3 className="title">My Account</h3>

      <div className="section">
        <div className="table">
          <div className="data">
            <p>Full Name</p>
            <p>{user?.fullName || "N/A"}</p>
          </div>
          <hr />
          <div className="data">
            <p>Email Address</p>
            <p>{user?.email || "N/A"}</p>
          </div>
          <hr />
          <div className="data">
            <p>Member Since</p>
            <p>{memberSince}</p>
          </div>
          <hr />
          <div className="data">
            <p>Account Type</p>
            <p>Educational Demo Account</p>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        <a href={FRONTEND_URL} className="btn btn-blue">
          Back to Website
        </a>
        <button
          type="button"
          onClick={logout}
          className="btn"
          style={{
            background: "#ff5722",
            border: "none",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </>
  );
};

export default Account;
