import React from 'react';
import { Play, ArrowDown, Shield, Award, Star } from 'lucide-react';

const Hero = () => {
  const handleBookNow = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      // Trigger toast notification
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  const scrollToGallery = () => {
    const gallery = document.querySelector('#gallery');
    if (gallery) {
      gallery.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          {/* TODO: Replace with actual hero video */}
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="font-poppins font-bold text-5xl md:text-7xl mb-6 animate-fade-in">
          Bring Back the 
          <span className="text-primary block">Showroom Shine</span>
        </h1>
        
        <p className="font-inter text-lg md:text-xl text-text-muted mb-8 max-w-2xl mx-auto animate-slide-up">
          Premium car detailing that protects, restores, and makes your ride feel brand new.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
          <button
            onClick={handleBookNow}
            className="bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-gold-lg hover:scale-105"
          >
            Book Your Detailing Today
          </button>
          
          <button
            onClick={scrollToGallery}
            className="border-2 border-white text-white hover:bg-white hover:text-background font-poppins font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center"
          >
            <Play className="w-5 h-5 mr-2" />
            See Our Work
          </button>
        </div>

        {/* CARLEXX Certification - Bottom of Hero */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-4xl px-4">
          <div className="bg-black/30 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-12">
              {/* CARLEXX Certification */}
              <div className="flex items-center space-x-3">
                <div className="bg-primary/20 rounded-full p-2">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-poppins font-bold text-primary text-sm">
                    CARLEXX
                  </div>
                  <div className="font-inter text-white/80 text-xs">
                    Certified Partner
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden lg:block w-px h-8 bg-white/20"></div>

              {/* Trust Stats */}
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-primary" />
                  <div>
                    <div className="font-poppins font-semibold text-white text-sm">10+</div>
                    <div className="font-inter text-white/70 text-xs">Years</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-primary" />
                  <div>
                    <div className="font-poppins font-semibold text-white text-sm">500+</div>
                    <div className="font-inter text-white/70 text-xs">Happy Clients</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Scroll Indicator */}
      </section>
  );
};

export default Hero;