import { Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { DASHBOARD_URL } from "./config";

function OpenAcc() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container p-3 p-md-5 mb-4 mb-md-5">
      <div className="row text-center">
        <div className="col-12">
          <h1 className="mt-3 mt-md-5">Open a Zerodha account</h1>
          <p className="mb-4">
            Modern platforms and apps, &#8377;0 investments, and flat &#8377;20
            indraday and F&amp;O trades.
          </p>
          {isAuthenticated ? (
            <a
              href={DASHBOARD_URL}
              className="p-2 btn btn-primary fs-5 mb-4 mb-md-5 cta-btn"
            >
              Open Dashboard
            </a>
          ) : (
            <Link
              to="/signup"
              className="p-2 btn btn-primary fs-5 mb-4 mb-md-5 cta-btn"
            >
              Sign up now
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default OpenAcc;
