function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row border-top p-3 p-md-5 align-items-center">
        <div className="col-12 col-md-6 p-3 p-md-5 text-center">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
        <div className="col-12 col-md-6 p-3 p-md-5 mt-2 mt-md-5">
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
              href={tryDemo}
              style={{ textDecoration: "none", color: "#387ed1" }}
            >
              Try demo &nbsp;&rarr;
            </a>

            <a
              href={learnMore}
              style={{ textDecoration: "none", color: "#387ed1" }}
            >
              Learn more &nbsp;&rarr;
            </a>
          </div>
          <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
            <a href={googlePlay}>
              <img src="Media/googlePlayBadge.svg" alt="Google Play" />
            </a>
            <a href={appStore}>
              <img src="Media/appstoreBadge.svg" alt="App Store" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
