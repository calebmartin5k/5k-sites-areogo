"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Factory Automation',
    description: 'Flexible systems for moving heavy loads in manufacturing assembly lines. Cost effective and safe with easily modified flow paths.',
    image: 'https://www.aerogo.com/wp-content/uploads/2016/02/home-factory-automation-01a.jpg.webp',
    link: '/applications/factory-automation/'
  },
  {
    title: 'Rigging / Millwright',
    description: 'AeroGo heavy duty Air Caster Rigging Systems provide a superior solution to move 500 lbs. to 5,000 tons, in any size or shape.',
    image: 'https://www.aerogo.com/wp-content/uploads/2016/02/home-rigging-millwright-01a.jpg.webp',
    link: '/industries/rigging-millwright/'
  },
  {
    title: 'Equipment Mobility',
    description: 'Air casters can be mounted underneath existing tooling or scaffolding to provide precise and reliable equipment movement.',
    image: 'https://www.aerogo.com/wp-content/uploads/2016/02/home-equipment-mobility-01a.jpg.webp',
    link: '/applications/equipment-mobility/'
  }
];

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.feature-card', 
        {
          y: 50,
          opacity: 0,
        },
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
            className="feature-card group bg-bg-card border border-white/5 overflow-hidden hover:border-brand-orange/30 transition-all duration-500 flex flex-col h-full relative"
          >
            {/* Decorative background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:16px_16px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>
            <div className="absolute -top-32 -left-32 w-64 h-64 bg-brand-blue-light/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>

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
              <h3 className="text-2xl font-serif mb-4 text-white group-hover:text-brand-orange transition-colors">
                {feature.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed mb-8 flex-grow font-light">
                {feature.description}
              </p>
              <a 
                href={feature.link} 
                className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-white group-hover:text-brand-orange transition-colors mt-auto"
              >
                Learn More <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

