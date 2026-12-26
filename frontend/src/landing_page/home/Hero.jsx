import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { DASHBOARD_URL } from "../../config";

function Hero() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <img src="/Media/homeHero.png" alt="Hero Image" className="mb-5" />
        <h1 className="mt-5">Invest in everything</h1>
        <p>
          Online platform to invest in stocks, IPOs, derivatives, mutual funds,
          ETFs, bonds, and more.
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
            Sign up for free
          </Link>
        )}
      </div>
    </div>
  );
}

export default Hero;
