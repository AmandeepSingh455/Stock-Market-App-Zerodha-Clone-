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
    <nav className="navbar border-bottom bg-white py-3">
      <div className="container d-flex justify-content-between align-items-center flex-wrap gap-3">
        <Link className="navbar-brand" to="/">
          <img
            src="/Media/logo.svg"
            alt="Zerodha"
            style={{ width: "130px" }}
          />
        </Link>

        <ul className="d-flex align-items-center flex-wrap gap-4 list-unstyled mb-0">
          {!isLoading && !isAuthenticated && (
            <>
              <li>
                <Link className="nav-link active" to="/signup">
                  Signup
                </Link>
              </li>
              <li>
                <Link className="nav-link active" to="/login">
                  Login
                </Link>
              </li>
            </>
          )}

          <li>
            <Link className="nav-link active" to="/about">
              About
            </Link>
          </li>

          <li>
            <Link className="nav-link active" to="/products">
              Products
            </Link>
          </li>

          <li>
            <Link className="nav-link active" to="/pricing">
              Pricing
            </Link>
          </li>

          <li>
            <Link className="nav-link active" to="/support">
              Support
            </Link>
          </li>

          {!isLoading && isAuthenticated && (
            <>
              <li>
                <a className="nav-link active fw-medium" href={DASHBOARD_URL}>
                  Dashboard
                </a>
              </li>
              <li className="d-flex align-items-center gap-2">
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
                  }}
                >
                  {getInitials(user?.fullName)}
                </span>
                <span className="small text-dark fw-medium">
                  {user?.fullName}
                </span>
              </li>
              <li>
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
    </nav>
  );
}

export default Navbar;
