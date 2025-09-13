import React from 'react';
import { Leaf, Truck, Shield, Award } from 'lucide-react';

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: Leaf,
      title: 'Produse Eco-Friendly',
      description: 'Utilizăm doar produse biodegradabile și sigure pentru mediu',
    },
    {
      icon: Truck,
      title: 'Serviciu Mobil',
      description: 'Venim la tine acasă sau la birou pentru confortul tău',
    },
    {
      icon: Shield,
      title: 'Garanție Satisfacție',
      description: 'Dacă nu ești mulțumit, refacem serviciul gratuit',
    },
    {
      icon: Award,
      title: 'Materiale Premium',
      description: 'Folosim doar produse de cea mai înaltă calitate',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-dark-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6">
            De Ce Să Ne <span className="text-primary">Alegi</span>
          </h2>
          <p className="font-inter text-lg text-text-muted max-w-2xl mx-auto">
            Experiența, calitatea și pasiunea noastră pentru detalii fac diferența
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <IconComponent className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-poppins font-semibold text-xl mb-4 text-white">
                  {benefit.title}
                </h3>
                <p className="font-inter text-text-muted">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;