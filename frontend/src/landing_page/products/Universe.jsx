import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { DASHBOARD_URL } from "../../config";

function Universe() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container mt-3">
      <div className="row text-center g-4">
        <div className="col-12">
          <h1>The Zerodha Universe</h1>
          <p>
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>
        <div className="col-6 col-md-4 p-2 p-md-3 mt-3 mt-md-5">
          <img src="/Media/smallcaseLogo.png" alt="" className="img-fluid" />
          <p className="text-small text-muted mt-2">
            Thematic investment plateform
          </p>
        </div>
        <div className="col-6 col-md-4 p-2 p-md-3 mt-3 mt-md-5">
          <img src="/Media/sensibullLogo.svg" alt="" className="img-fluid" />
          <p className="text-small text-muted mt-3 mt-md-4">
            Thematic investment plateform
          </p>
        </div>
        <div className="col-6 col-md-4 p-2 p-md-3 mt-3 mt-md-5">
          <img src="/Media/goldenpiLogo.png" alt="" className="img-fluid" />
          <p className="text-small text-muted mt-2">
            Thematic investment plateform
          </p>
        </div>
        <div className="col-6 col-md-4 p-2 p-md-3 mt-3 mt-md-5">
          <img src="/Media/sensibullLogo.svg" alt="" className="img-fluid" />
          <p className="text-small text-muted mt-2">
            Thematic investment plateform
          </p>
        </div>
        <div className="col-6 col-md-4 p-2 p-md-3 mt-3 mt-md-5">
          <img src="/Media/goldenpiLogo.png" alt="" className="img-fluid" />
          <p className="text-small text-muted mt-2">
            Thematic investment plateform
          </p>
        </div>
        <div className="col-6 col-md-4 p-2 p-md-3 mt-3 mt-md-5">
          <img src="/Media/smallcaseLogo.png" alt="" className="img-fluid" />
          <p className="text-small text-muted mt-2">
            Thematic investment plateform
          </p>
        </div>
        <div className="col-12">
          {isAuthenticated ? (
            <a
              href={DASHBOARD_URL}
              className="p-2 btn btn-primary fs-5 mt-4 mt-md-5 mb-5 cta-btn"
            >
              Open Dashboard
            </a>
          ) : (
            <Link
              to="/signup"
              className="p-2 btn btn-primary fs-5 mt-4 mt-md-5 mb-5 cta-btn"
            >
              Sign up for free
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Universe;
