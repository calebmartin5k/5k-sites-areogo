"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const clients = [
  { name: 'Airbus', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/airbus-logo-238x157-.jpg' },
  { name: 'BAE Systems', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/bae-systems-logo-238x157-1.jpg' },
  { name: 'Bell', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/bell-logo-238x157-.jpg' },
  { name: 'Boeing', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/boeing-logo-238x157-1.jpg' },
  { name: 'Bombadier', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/bombadier-logo-238x157-.jpg' },
  { name: 'Embraer', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/embraer-logo-238x157-.jpg' },
  { name: 'GE', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/ge-logo-238x157-.jpg' },
  { name: 'General Dynamics', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/general-dynamics-logo-238x157-copy.jpg' },
  { name: 'Gulfstream', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/gulfstream-logo-238x157-.jpg' },
  { name: 'Honeywell', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/honeywell-logo.jpg' },
  { name: 'Lockheed', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/lockheed-logo-238x157-.jpg' },
  { name: 'Northrup Grumman', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/northrup-grumman-logo-238x157-.jpg' },
  { name: 'Pratt Whitney', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/pratt-whitney-logo-238x157-.jpg' },
  { name: 'Rolls Royce', image: 'https://www.aerogo.com/wp-content/uploads/2022/02/partner-logo-238x157-rolls-royce.jpg' },
];

export default function AircraftManufacturingClients() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.client-header', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
      });
      
      // Infinite scroll effect
      if (scrollerRef.current) {
        gsap.to(scrollerRef.current, {
          xPercent: -50,
          ease: "none",
          duration: 30,
          repeat: -1,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center client-header">
        <h2 className="text-3xl md:text-5xl font-serif text-brand-blue mb-6">
          Providing Solutions To
        </h2>
        <div className="w-16 h-[2px] bg-brand-orange mx-auto"></div>
      </div>

      <div className="w-full overflow-hidden flex">
        <div ref={scrollerRef} className="flex gap-8 items-center w-max pl-8">
          {[...clients, ...clients].map((client, index) => (
            <div key={index} className="w-48 h-32 flex-shrink-0 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 opacity-70 hover:opacity-100 cursor-pointer">
              <img 
                src={client.image} 
                alt={client.name} 
                className="max-w-full max-h-full object-contain mix-blend-multiply"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
