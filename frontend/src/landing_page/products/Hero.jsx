// import LeftSection from "./LeftImage";

function Hero() {
  return (
    <div className="container">
      <div
        className="row text-center"
        style={{
          paddingTop: "110px",
          paddingBottom: "145px",
          color: "#424242",
        }}
      >
        <div className="col-12">
          <h1
            style={{
              fontSize: "34px",
              fontWeight: "500",
            }}
          >
            Zerodha Products
          </h1>

          <h3
            className="mt-4"
            style={{
              fontSize: "24px",
              fontWeight: "400",
            }}
          >
            Sleek, modern, and intuitive trading platforms
          </h3>

          <p
            style={{
              fontSize: "20px",
              marginTop: "32px",
              marginBottom: "0",
            }}
          >
            Check out our{" "}
            <a
              href="#investment-offerings"
              style={{
                textDecoration: "none",
                color: "#387ed1",
                fontWeight: "500",
              }}
            >
              investment offerings &rarr;
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
