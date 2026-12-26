import { Routes, Route } from "react-router-dom";
import ProductsPage from "./landing_page/products/ProductsPage";
import PricingHero from "./landing_page/pricing/Hero";
import SupportPage from "./landing_page/support/SupportPage";
import AboutPage from "./landing_page/about/AboutPage";
// import SuppotHero from "./landing_page/support/Hero";
import SignUP from "./landing_page/signup/SignUp";
import Login from "./landing_page/auth/Login";
import Footer from "./Footer";

import Awards from "./landing_page/home/Awards";
import Education from "./landing_page/home/Education";
import Hero from "./landing_page/home/Hero";
import Pricing from "./landing_page/home/Pricing";
import Stat from "./landing_page/home/Stats";
import Navbar from "./Navbar";
import OpenAcc from "./OpenAcc";
import NotFound from "./landing_page/notfound";
// import AboutPage from "./landing_page/about/AboutPage";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Awards />
              <Stat />
              <Pricing />
              <Education />
              <OpenAcc />
            </>
          }
        />

        <Route path="/about" element={<AboutPage/>} />
        <Route path="/products" element={<ProductsPage/>} />
        <Route path="/pricing" element={<PricingHero/>} />
        <Route path="/signup" element={<SignUP/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/support" element={<SupportPage/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;