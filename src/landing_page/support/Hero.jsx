function SupportHero() {
  const linkStyle = {
    color: "white",
    fontSize: "14px",
    textDecoration: "underline",
  };

  return (
    <div
      className="container-fluid text-white"
      style={{ backgroundColor: "#387ed1" }}
    >
      <div className="container p-5">


        <div className="d-flex justify-content-between mb-5">
          <h5>Support Portal</h5>
          <a href="#" style={linkStyle}>Track Tickets</a>
        </div>

        <div className="row justify-content-between">


          <div className="col-6">
            <p style={{ fontSize: "22px" }}>
              Search for an answer or browse help topics
              to create a ticket
            </p>

            <input
              type="text"
              placeholder="Eg: how do i activate F&O, why is my order getting rejected.."
              className="form-control p-3 mb-3"
              style={{ height: "60px", fontSize: "14px" }}
            />

            <div className="d-flex flex-wrap gap-3">
              <a href="#" style={linkStyle}>
                Track account opening
              </a>

              <a href="#" style={linkStyle}>
                Track segment activation
              </a>

              <a href="#" style={linkStyle}>
                Intraday margins
              </a>

              <a href="#" style={linkStyle}>
                Kite user manual
              </a>
            </div>
          </div>


          <div className="col-5">
            <h5>Featured</h5>

            <ol>
              <li className="mb-3">
                <a href="#" style={linkStyle}>
                  Current Takeovers and Delisting - January 2024
                </a>
              </li>

              <li>
                <a href="#" style={linkStyle}>
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ol>
          </div>

        </div>
      </div>
    </div>
  );
}

export default SupportHero;