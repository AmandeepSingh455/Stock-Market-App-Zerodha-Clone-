function RightSection({
  productName,
  productDescription,
  learnMore,
  imageURL,
}) {
  return (
    <div className="container">
      <div className="row border-top p-5 align-items-center">

        <div className="col-6 p-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>

          <div
            style={{
              display: "flex",
              gap: "80px",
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

        <div className="col-6 p-5">
          <img
            src={imageURL}
            alt={productName}
            style={{ width: "100%" }}
          />
        </div>

      </div>
    </div>
  );
}

export default RightSection;