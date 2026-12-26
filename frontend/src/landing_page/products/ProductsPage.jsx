import Hero from "./Hero.jsx";
import LeftSection from "./LeftImage.jsx";
import RightSection from "./RightSection.jsx";
import Universe from "./Universe.jsx";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageURL="/Media/kite.png"
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
      <RightSection
        productName="Console"
        productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnMore=""
        imageURL="/Media/console.png"
      />
      <LeftSection
        imageURL="/Media/coin.png"
        productName="Coin"
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
      <RightSection
        productName="Kite Connect API"
        productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learnMore=""
        imageURL="/Media/kiteconnect.png"
      />
      <LeftSection
        imageURL="/Media/varsity.png"
        productName="Varsity mobile"
        productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
      <div className="container text-center" style={{ padding: "100px 20px" }}>
        <p
          style={{
            fontSize: "24px",
            fontWeight: "400",
            color: "#424242",
          }}
        >
          Want to know more about our technology stack? Check out the{" "}
          <a
            href="https://zerodha.tech/"
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#387ed1",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            Zerodha.tech
          </a>{" "}
          blog.
        </p>
      </div>
      <Universe />
    </>
  );
}

export default ProductsPage;
