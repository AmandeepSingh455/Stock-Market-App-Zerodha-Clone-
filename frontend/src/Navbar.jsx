import { Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className="navbar border-bottom bg-white py-3">
      <div className="container  d-flex justify-content-between align-items-center flex-wrap gap-3">
        <Link className="navbar-brand" to="/">
          <img
            src="/Media/logo.svg"
            alt="Zerodha"
            style={{ width: "130px" }}
          />
        </Link>

        <ul className="d-flex align-items-center flex-wrap gap-4 list-unstyled mb-0">
          {!isAuthenticated && (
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

          {isAuthenticated && (
            <>
              <li>
                <a className="nav-link active" href="http://localhost:5173">
                  {user?.fullName}
                </a>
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
