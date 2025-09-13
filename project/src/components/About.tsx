import React from 'react';
import { Users, Award, Clock } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-dark-card to-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6">
              Despre <span className="text-primary">LUS Detailing</span>
            </h2>
            
            <p className="font-inter text-lg text-text-muted mb-8">
              LUS Detailing a început din pasiunea pentru mașini și dorința de a oferi servicii de cea mai înaltă calitate. Cu peste 10 ani de experiență în domeniu, am dezvoltat tehnici avansate și folosim cele mai bune produse disponibile pe piață.
            </p>
            
            <p className="font-inter text-lg text-text-muted mb-8">
              Suntem certificați CARLEXX pentru ceramic coating și colaborăm cu branduri premium pentru a garanta rezultate excepționale. Fiecare mașină este tratată cu atenția la detalii pe care o merită.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <div className="font-poppins font-bold text-2xl text-primary mb-2">10+</div>
                <div className="font-inter text-text-muted text-sm">Ani Experiență</div>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <div className="font-poppins font-bold text-2xl text-primary mb-2">5+</div>
                <div className="font-inter text-text-muted text-sm">Certificări</div>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <div className="font-poppins font-bold text-2xl text-primary mb-2">500+</div>
                <div className="font-inter text-text-muted text-sm">Clienți Mulțumiți</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-gold">
              <img 
                src="https://images.pexels.com/photos/5214044/pexels-photo-5214044.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="LUS Detailing Team at Work"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-poppins font-semibold text-lg">
                  Precizie în fiecare detaliu
                </p>
              </div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 bg-primary text-background p-6 rounded-2xl shadow-gold">
              <div className="text-center">
                <div className="font-poppins font-bold text-2xl">98%</div>
                <div className="font-inter text-sm">Satisfacție Clienți</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;