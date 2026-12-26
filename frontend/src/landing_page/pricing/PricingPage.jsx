function PricingPage() {
  return (
    <div className="container ">
      <div className="row p-5 mt-5 border-bottom text-center ">
        <h1>Charges</h1>
        <h3 className="text-muted fs-5">
          Free equity investments and flat ₹20 traday and F&O trades
        </h3>
      </div>
      <div className="row  mt-5 tect-center">
        <div className="col-4 p-3 text-center">
          <img
            src="/Media/pricingEquity.svg"
            alt="Free equity delivery"
            style={{
              width: "100%",
              maxWidth: "250px",
              height: "180px",
              objectFit: "contain",
            }}
          />

          <h1
            className="mt-5 mb-4"
            style={{
              fontSize: "28px",
              fontWeight: "500",
              color: "#424242",
            }}
          >
            Free equity delivery
          </h1>

          <p
            className="text-muted"
            style={{
              fontSize: "17px",
              lineHeight: "1.8",
            }}
          >
            All equity delivery investments (NSE, BSE), are absolutely free — ₹0
            brokerage.
          </p>
        </div>
        <div className="col-4 p-3 text-center">
          <img
            src="/Media/intradayTrades.svg"
            alt="Intraday trades"
            style={{
              width: "100%",
              maxWidth: "250px",
              height: "180px",
              objectFit: "contain",
            }}
          />

          <h1
            className="mt-5 mb-4"
            style={{
              fontSize: "28px",
              fontWeight: "500",
              color: "#424242",
            }}
          >
            Intraday and F&O trades
          </h1>

          <p
            className="text-muted"
            style={{
              fontSize: "17px",
              lineHeight: "1.8",
            }}
          >
            Flat ₹20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>

        <div className="col-4 p-3 text-center">
          <img
            src="/Media/pricingMF.svg"
            alt="Free direct MF"
            style={{
              width: "100%",
              maxWidth: "250px",
              height: "180px",
              objectFit: "contain",
            }}
          />

          <h1
            className="mt-5 mb-4"
            style={{
              fontSize: "28px",
              fontWeight: "500",
              color: "#424242",
            }}
          >
            Free direct MF
          </h1>

          <p
            className="text-muted"
            style={{
              fontSize: "17px",
              lineHeight: "1.8",
            }}
          >
            All direct mutual fund investments are absolutely free — ₹0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PricingPage;
