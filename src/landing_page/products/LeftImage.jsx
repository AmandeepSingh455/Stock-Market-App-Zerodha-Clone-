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
    <div className="container ">
      <div className="row border-top p-5">
        <div className="col-6 p-5">
          <img src={imageURL} alt="" />
        </div>
        <div className="col-6 p-5 mt-5">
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
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="Media/googlePlayBadge.svg" alt="" />
            </a>
            <a href={appStore}>
              <img
                src="Media/appstoreBadge.svg"
                style={{ marginLeft: "50px" }}
                alt=""
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
