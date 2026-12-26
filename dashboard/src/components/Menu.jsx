import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FRONTEND_URL } from "../config";

const Menu = () => {
  const { user, logout } = useAuth();
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
    setIsProfileDropdownOpen(false);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const getInitials = (name) => {
    if (!name) return "ZU";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt="StockMarket"
        style={{ width: "50px" }}
      />
      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleMenuClick(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleMenuClick(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="funds"
              onClick={() => handleMenuClick(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleMenuClick(6)}
            >
              <p className={selectedMenu === 6 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />
        <div style={{ position: "relative" }}>
          <div className="profile" onClick={handleProfileClick}>
            <div className="avatar">{getInitials(user?.fullName)}</div>
            <p className="username">{user?.fullName || "USERID"}</p>
          </div>
          {isProfileDropdownOpen && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                right: 0,
                marginTop: "8px",
                minWidth: "200px",
                background: "#fff",
                border: "1px solid rgb(224, 224, 224)",
                borderRadius: "4px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                padding: "12px",
                zIndex: 50,
              }}
            >
              <p
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: "rgb(70, 70, 70)",
                  marginBottom: "2px",
                }}
              >
                {user?.fullName}
              </p>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "rgb(145, 145, 145)",
                  marginBottom: "10px",
                  wordBreak: "break-word",
                }}
              >
                {user?.email}
              </p>
              <div
                style={{
                  borderTop: "1px solid rgb(235, 234, 234)",
                  paddingTop: "8px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <Link
                  to="/account"
                  onClick={() => handleMenuClick(7)}
                  style={{
                    fontSize: "0.8rem",
                    color: "rgb(70, 70, 70)",
                    textDecoration: "none",
                    padding: "4px 2px",
                  }}
                >
                  My Account
                </Link>
                <a
                  href={FRONTEND_URL}
                  style={{
                    fontSize: "0.8rem",
                    color: "rgb(70, 70, 70)",
                    textDecoration: "none",
                    padding: "4px 2px",
                  }}
                >
                  Back to Website
                </a>
                <button
                  type="button"
                  onClick={logout}
                  style={{
                    width: "100%",
                    marginTop: "4px",
                    padding: "6px 10px",
                    fontSize: "0.8rem",
                    color: "#fff",
                    background: "#4184f3",
                    border: "none",
                    borderRadius: "3px",
                    cursor: "pointer",
                  }}
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
