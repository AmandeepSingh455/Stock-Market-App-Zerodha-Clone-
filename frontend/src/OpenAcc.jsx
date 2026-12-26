import { Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { DASHBOARD_URL } from "./config";

function OpenAcc() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">Open a Zerodha account</h1>
        <p>
          Modern platforms and apps, &#8377;0 investments, and flat &#8377;20
          indraday and F&amp;O trades.
        </p>
        {isAuthenticated ? (
          <a
            href={DASHBOARD_URL}
            className="p-2 btn btn-primary fs-5 mb-5"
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
            className="p-2 btn btn-primary fs-5 mb-5"
            style={{
              width: "20%",
              margin: "0 auto",
            }}
          >
            Sign up now
          </Link>
        )}
      </div>
    </div>
  );
}

export default OpenAcc;
