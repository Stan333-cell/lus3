import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import FeaturedPackage from './components/FeaturedPackage';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import About from './components/About';
import CTASection from './components/CTASection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Toast from './components/Toast';

function App() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <Gallery />
      <CTASection />
      <Services />
      <FeaturedPackage />
      <Testimonials />
      <FAQ />
      <Footer />
      <Toast />
    </div>
  );
}

export default App;