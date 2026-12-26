import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { DASHBOARD_URL } from "../../config";

function Universe() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container mt-3">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-4 p-3 mt-5">
          <img src="/Media/smallcaseLogo.png" alt="" />
          <p className="text-small text-muted">Thematic investment plateform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/Media/sensibullLogo.svg" alt="" />
          <p className="text-small text-muted mt-4">Thematic investment plateform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/Media/goldenpiLogo.png" alt="" />
          <p className="text-small text-muted">Thematic investment plateform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/Media/sensibullLogo.svg" alt="" />
          <p className="text-small text-muted">Thematic investment plateform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/Media/goldenpiLogo.png" alt="" />
          <p className="text-small text-muted">Thematic investment plateform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="/Media/smallcaseLogo.png" alt="" />
          <p className="text-small text-muted">Thematic investment plateform</p>
        </div>
        {isAuthenticated ? (
          <a
            href={DASHBOARD_URL}
            className="p-2 btn btn-primary fs-5 mt-5 mb-5"
            style={{
              width: "20%",
              margin: "0 auto",
            }}
          >
            Open Dashboard
          </a>
        ) : (
          <Link
            to="/signup"
            className="p-2 btn btn-primary fs-5 mt-5 mb-5"
            style={{
              width: "20%",
              margin: "0 auto",
            }}
          >
            Sign up for free
          </Link>
        )}
      </div>
    </div>
  );
}

export default Universe;
