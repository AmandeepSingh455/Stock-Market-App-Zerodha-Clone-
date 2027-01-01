import { Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { DASHBOARD_URL } from "./config";

const getInitials = (name) => {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

function Navbar() {
  const { isAuthenticated, isLoading, user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg border-bottom bg-white py-3">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img
            src="/Media/logo.svg"
            alt="Zerodha"
            style={{ width: "130px" }}
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto d-flex align-items-lg-center gap-2 gap-lg-0 mt-3 mt-lg-0 list-unstyled mb-0">
            {!isLoading && !isAuthenticated && (
              <>
                <li className="nav-item">
                  <Link className="nav-link active" to="/signup">
                    Signup
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" to="/login">
                    Login
                  </Link>
                </li>
              </>
            )}

            <li className="nav-item">
              <Link className="nav-link active" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/products">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/pricing">
                Pricing
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active" to="/support">
                Support
              </Link>
            </li>

            {!isLoading && isAuthenticated && (
              <>
                <li className="nav-item">
                  <a className="nav-link active fw-medium" href={DASHBOARD_URL}>
                    Dashboard
                  </a>
                </li>
                <li className="nav-item d-flex align-items-center gap-2 py-2 py-lg-0 me-lg-3">
                  <span
                    aria-hidden="true"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      color: "#387ed1",
                      backgroundColor: "#eef5fc",
                      flexShrink: 0,
                    }}
                  >
                    {getInitials(user?.fullName)}
                  </span>
                  <span className="small text-dark fw-medium">
                    {user?.fullName}
                  </span>
                </li>
                <li className="nav-item py-1 py-lg-0">
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
