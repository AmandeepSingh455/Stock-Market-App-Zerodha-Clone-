function CreateTicket() {
  const linkStyle = {
    textDecoration: "none",
    color: "#387ed1",
    fontSize: "14px",
  };

  return (
    <div className="container">
      <div className="row mt-4 mt-md-5 p-3 p-md-4 g-4">
        <div className="col-12">
          <h1 className="fs-4 mb-2 mb-md-4">
            To create a ticket, select a relevant topic
          </h1>
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <h4 className="fs-6 mb-3 mb-md-4">
            <i className="fa-solid fa-circle-plus me-2"></i>
            Account Opening
          </h4>

          <div className="d-flex flex-column gap-3">
            <a href="#" style={linkStyle}>
              Online Account Opening
            </a>
            <a href="#" style={linkStyle}>
              Offline Account Opening
            </a>
            <a href="#" style={linkStyle}>
              Company, Partnership and HUF Account Opening
            </a>
            <a href="#" style={linkStyle}>
              NRI Account Opening
            </a>
            <a href="#" style={linkStyle}>
              Charges at Zerodha
            </a>
            <a href="#" style={linkStyle}>
              Zerodha IDFC FIRST Bank 3-in-1 Account
            </a>
            <a href="#" style={linkStyle}>
              Getting Started
            </a>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <h4 className="fs-6 mb-3 mb-md-4">
            <i className="fa-solid fa-user me-2"></i>
            Your Zerodha Account
          </h4>

          <div className="d-flex flex-column gap-3">
            <a href="#" style={linkStyle}>
              Login Credentials
            </a>
            <a href="#" style={linkStyle}>
              Account Modification and Segment Addition
            </a>
            <a href="#" style={linkStyle}>
              DP ID and bank details
            </a>
            <a href="#" style={linkStyle}>
              Your Profile
            </a>
            <a href="#" style={linkStyle}>
              Transfer and conversion of shares
            </a>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <h4 className="fs-6 mb-3 mb-md-4">
            <i className="fa-solid fa-chart-column me-2"></i>
            Your Zerodha Account
          </h4>

          <div className="d-flex flex-column gap-3">
            <a href="#" style={linkStyle}>
              Margin/leverage, Product and Order types
            </a>
            <a href="#" style={linkStyle}>
              Kite Web and Mobile
            </a>
            <a href="#" style={linkStyle}>
              Trading FAQs
            </a>
            <a href="#" style={linkStyle}>
              Corporate Actions
            </a>
            <a href="#" style={linkStyle}>
              Sentinel
            </a>
            <a href="#" style={linkStyle}>
              Kite API
            </a>
            <a href="#" style={linkStyle}>
              Pi and other platform
            </a>
            <a href="#" style={linkStyle}>
              Stockreports+
            </a>
            <a href="#" style={linkStyle}>
              GTT
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
