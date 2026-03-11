"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Air Caster Rigging System',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/02/manufacturing-product-image-air-caster-rigging-system.jpg',
    link: '/products/air-caster-rigging-system/'
  },
  {
    title: 'Aero-Pallet',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/02/manufacturing-product-image-aero-pallet.jpg',
    link: '/products/aero-pallet/'
  },
  {
    title: 'Customized Solutions',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-Customized-Moving-Solutions.jpg',
    link: '/products/customized-systems/'
  }
];

export default function AircraftManufacturingFeatures() {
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
    <section ref={containerRef} className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10 bg-bg-dark">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        <div className="absolute -inset-8 bg-white/5 backdrop-blur-sm -z-10 hidden md:block"></div>
        
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="feature-card group bg-bg-card border border-white/5 overflow-hidden hover:border-brand-orange/30 transition-all duration-500 flex flex-col h-full relative"
          >
            {/* Decorative background elements */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>
            <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>

            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20"></div>
            <div className="relative h-72 overflow-hidden bg-white/5 flex items-center justify-center">
              <div className="absolute inset-0 bg-brand-blue/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img 
                src={feature.image} 
                alt={feature.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="p-10 flex flex-col flex-grow relative items-center text-center">
              <h3 className="text-2xl font-serif mb-6 text-white group-hover:text-brand-orange transition-colors">
                {feature.title}
              </h3>
              <a 
                href={feature.link} 
                className="inline-flex items-center gap-2 px-6 py-3 border border-brand-orange text-brand-orange text-xs tracking-widest uppercase font-semibold hover:bg-brand-orange hover:text-white transition-all duration-300 mt-auto"
              >
                GO TO PRODUCT
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
