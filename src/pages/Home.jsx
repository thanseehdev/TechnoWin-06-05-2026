import About from "../components/About";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Products from "../components/Products";
import Services from "../components/Services";
import WhyUpvc from "../components/WhyUpvc";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import ServiceCoverage from "../components/VM";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import FloatingButtons from "../components/FloatingButtons";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Services />
      <WhyUpvc />
      <Gallery />
      <Reviews />
      <ServiceCoverage />
      <Contact />
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default Home;