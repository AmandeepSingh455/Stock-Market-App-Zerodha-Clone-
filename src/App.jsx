import Footer from "./Footer";
import Awards from "./landing_page/home/Awards";
import Education from "./landing_page/home/Education";
import Hero from "./landing_page/home/Hero";
import Pricing from "./landing_page/home/Pricing";
import Stat from "./landing_page/home/Stats";
import Navbar from "./Navbar";
import OpenAcc from "./OpenAcc";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Awards />
      <Stat />
      <Pricing />
      <Education />
      <OpenAcc />
      <Footer />
    </>
  );
}

export default App;
