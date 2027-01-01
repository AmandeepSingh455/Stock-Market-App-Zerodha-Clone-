function Education() {
  return (
    <div className="container mt-5 px-3 px-md-0">
      <div className="row align-items-center g-4">
        <div className="col-12 col-md-6 text-center text-md-start">
          <img
            src="/Media/education.svg"
            alt="Market Education"
            className="img-fluid"
            style={{ width: "70%", maxWidth: "360px" }}
          />
        </div>

        <div className="col-12 col-md-6">
          <h1 className="mb-3 fs-2">Free and open market education</h1>

          <p>
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>

          <a
            href="https://zerodha.com/varsity/"
            style={{ textDecoration: "none" }}
          >
            Varsity <i className="fa-solid fa-arrow-right-long"></i>
          </a>

          <p className="mt-4 mt-md-5">
            TradingQ&amp;A, the most active trading and investment community in
            India for all your market related queries.
          </p>

          <a
            href="https://tradingqna.com/"
            style={{ textDecoration: "none" }}
          >
            TradingQ&amp;A <i className="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
