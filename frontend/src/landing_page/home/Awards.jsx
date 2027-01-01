function Awards() {
  return (
    <div className="container mb-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 p-3 p-md-5 text-center">
          <img src="/Media/largestBroker.svg" alt="" className="img-fluid" />
        </div>
        <div className="col-12 col-md-6 p-3 p-md-5 mt-3 mt-md-5">
          <h1>Largest stock broker in India</h1>
          <p className="mb-4 mb-md-5">
            2+ million Zerotha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>
          <div className="row">
            <div className="col-12 col-sm-6">
              <ul>
                <li>
                  <p>Futures and Options</p>
                </li>
                <li>
                  <p>Commodity derivatives</p>
                </li>
                <li>
                  <p>Currency derivations</p>
                </li>
              </ul>
            </div>
            <div className="col-12 col-sm-6 mb-4 mb-md-5">
              <ul>
                <li>
                  <p>Stocks &amp; IPOs</p>
                </li>
                <li>
                  <p>Direct mutual funds</p>
                </li>
                <li>
                  <p>Bonds and Govt. Securities</p>
                </li>
              </ul>
            </div>
          </div>
          <img
            src="/Media/pressLogos.png"
            alt="Press Logos"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;
