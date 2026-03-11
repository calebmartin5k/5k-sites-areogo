"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Aircraft',
    load: '57,000 lbs.',
    benefits: [
      'Reduced hours for line moves',
      'Faster positioning of the work stands lowering overall cycle times',
      'Easier to accurately position work stands around the aircraft',
      'Improved safety for both aircraft and personnel'
    ],
    image: 'https://www.aerogo.com/wp-content/uploads/2021/09/applications-aircraft_aircraft_tooling.jpg',
    link: '/products/power-drives/'
  },
  {
    title: 'Aircraft Transport',
    load: '50,000 lbs. (22,680 kg).',
    benefits: [
      'In-position, about center turntable style rotation of the air frame',
      '4-direction travel via steerable drives',
      'Remote controlled steering ensures safety of aircraft and personnel'
    ],
    image: 'https://www.aerogo.com/wp-content/uploads/2021/09/applications-aircraft_aircraft_transport.jpg',
    link: '/products/customized-systems/'
  },
  {
    title: 'Aircraft Engine Transport',
    load: '5,600 lbs.',
    benefits: [
      'Load configuration flexibility',
      'Highly maneuverable',
      'Protects engine from falls'
    ],
    image: 'https://www.aerogo.com/wp-content/uploads/2021/09/applications-aircraft_engine_transport.jpg',
    link: '/products/customized-systems/'
  }
];

export default function AircraftFeatures() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.feature-card', 
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out'
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10 -mt-32">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {/* Decorative background for the grid */}
        <div className="absolute -inset-8 bg-white/5 backdrop-blur-sm -z-10 hidden md:block"></div>
        
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="feature-card group bg-bg-card border border-white/5 overflow-hidden hover:border-brand-orange/30 transition-all duration-500 flex flex-col h-full relative shadow-2xl"
          >
            {/* Decorative background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>

            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20"></div>
            <div className="relative h-72 overflow-hidden">
              <div className="absolute inset-0 bg-brand-blue/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img 
                src={feature.image} 
                alt={feature.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="p-10 flex flex-col flex-grow relative">
              <h3 className="text-2xl font-serif mb-2 text-white group-hover:text-brand-orange transition-colors">
                {feature.title}
              </h3>
              <p className="text-brand-orange text-sm font-semibold mb-4 tracking-wider">
                Load: {feature.load}
              </p>
              <div className="text-text-muted text-sm leading-relaxed mb-8 flex-grow font-light">
                <p className="mb-2 font-medium text-white/80">Benefits:</p>
                <ul className="list-disc pl-4 space-y-1">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              </div>
              <a 
                href={feature.link} 
                className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-white group-hover:text-brand-orange transition-colors mt-auto"
              >
                Go to product page <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
