import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Services from './components/Services';
import WhyUpvc from './components/WhyUpvc';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import ServiceCoverage from './components/VM';

function App() {
  return (
    <div className="bg-white min-h-screen text-secondary">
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
    </div>
  );
}

export default App;
