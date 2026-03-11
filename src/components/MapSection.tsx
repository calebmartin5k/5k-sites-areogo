"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MapSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.map-element', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
      <div className="text-center mb-16">
        <h2 className="map-element text-4xl md:text-5xl font-serif font-light mb-6">
          Find A Representative <span className="italic text-brand-orange">Near You</span>
        </h2>
        <p className="map-element text-text-muted font-light max-w-2xl mx-auto">
          Our global network of representatives is ready to assist you with your heavy load moving needs.
        </p>
      </div>

      <div className="map-element relative w-full max-w-5xl mx-auto aspect-[2/1] bg-white/5 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center p-8">
        {/* We use a stylized map image or SVG here. For now, a placeholder that fits the theme */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100%' height='100%' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='dots' width='20' height='20' patternUnits='userSpaceOnUse'%3E%3Ccircle cx='2' cy='2' r='1' fill='%23ffffff'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%' height='100%' fill='url(%23dots)'/%3E%3C/svg%3E")`,
          backgroundSize: '20px 20px'
        }}></div>
        
        <div className="relative z-10 w-full h-full flex items-center justify-center">
             <svg viewBox="0 0 1000 500" className="w-full h-full opacity-80" fill="none" stroke="currentColor" strokeWidth="1">
                {/* Simplified world map paths for decorative purposes */}
                <path d="M150,100 Q200,80 250,120 T300,150" stroke="#F37420" fill="none" />
                <path d="M450,120 Q500,100 550,140 T600,180" stroke="#005984" fill="none" />
                <path d="M750,150 Q800,130 850,170 T900,200" stroke="#F37420" fill="none" />
                
                <path d="M200,250 Q250,230 300,270 T350,300" stroke="#005984" fill="none" />
                <path d="M500,280 Q550,260 600,300 T650,330" stroke="#F37420" fill="none" />
                <path d="M800,260 Q850,240 900,280 T950,310" stroke="#005984" fill="none" />

                <path d="M250,400 Q300,380 350,420 T400,450" stroke="#F37420" fill="none" />
                <path d="M550,420 Q600,400 650,440 T700,470" stroke="#005984" fill="none" />

                {/* Nodes */}
                <circle cx="150" cy="100" r="4" fill="#F37420" />
                <circle cx="300" cy="150" r="4" fill="#F37420" />
                <circle cx="450" cy="120" r="4" fill="#005984" />
                <circle cx="600" cy="180" r="4" fill="#005984" />
                <circle cx="750" cy="150" r="4" fill="#F37420" />
                <circle cx="900" cy="200" r="4" fill="#F37420" />

                <circle cx="200" cy="250" r="4" fill="#005984" />
                <circle cx="350" cy="300" r="4" fill="#005984" />
                <circle cx="500" cy="280" r="4" fill="#F37420" />
                <circle cx="650" cy="330" r="4" fill="#F37420" />
                <circle cx="800" cy="260" r="4" fill="#005984" />
                <circle cx="950" cy="310" r="4" fill="#005984" />

                <circle cx="250" cy="400" r="4" fill="#F37420" />
                <circle cx="400" cy="450" r="4" fill="#F37420" />
                <circle cx="550" cy="420" r="4" fill="#005984" />
                <circle cx="700" cy="470" r="4" fill="#005984" />
             </svg>
        </div>

        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <div className="bg-bg-dark/80 backdrop-blur-sm border border-white/10 px-8 py-6 rounded-lg text-center pointer-events-auto">
                <h3 className="text-xl font-serif mb-4 text-white">Global Dealer Network</h3>
                <a 
                    href="https://www.aerogo.com/contact/dealer-locator/" 
                    className="inline-block px-6 py-3 bg-brand-orange text-white text-xs tracking-widest uppercase font-semibold hover:bg-white hover:text-brand-orange transition-colors duration-300"
                >
                    Find a Dealer
                </a>
            </div>
        </div>
      </div>
    </section>
  );
}
