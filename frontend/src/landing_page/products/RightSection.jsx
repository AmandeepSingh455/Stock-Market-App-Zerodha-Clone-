function RightSection({
  productName,
  productDescription,
  learnMore,
  imageURL,
}) {
  return (
    <div className="container">
      <div className="row border-top p-3 p-md-5 align-items-center">
        <div className="col-12 col-md-6 p-3 p-md-5 order-2 order-md-1">
          <h1>{productName}</h1>
          <p>{productDescription}</p>

          <div
            className="d-flex flex-wrap"
            style={{
              gap: "24px 48px",
              fontSize: "17px",
              fontWeight: "500",
            }}
          >
            <a
              href={learnMore}
              style={{ textDecoration: "none", color: "#387ed1" }}
            >
              Learn more &nbsp;&rarr;
            </a>
          </div>
        </div>

        <div className="col-12 col-md-6 p-3 p-md-5 text-center order-1 order-md-2">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ width: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
