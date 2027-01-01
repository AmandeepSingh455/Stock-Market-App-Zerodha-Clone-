import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { DASHBOARD_URL } from "../../config";

function Hero() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container p-3 p-md-5 mb-4 mb-md-5">
      <div className="row text-center">
        <div className="col-12">
          <img
            src="/Media/homeHero.png"
            alt="Hero Image"
            className="img-fluid mb-4 mb-md-5"
          />
          <h1 className="mt-3 mt-md-5">Invest in everything</h1>
          <p className="mb-4">
            Online platform to invest in stocks, IPOs, derivatives, mutual funds,
            ETFs, bonds, and more.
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
              Sign up for free
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Hero;
