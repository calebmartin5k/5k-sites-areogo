"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AircraftManufacturingTestimonial() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.test-content', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-bg-card relative border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 -skew-x-12 translate-x-20"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-brand-orange/5 skew-x-12 -translate-x-20"></div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center test-content">
        <div className="mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-brand-orange"></div>
            <span className="text-brand-orange text-xs tracking-[0.2em] uppercase font-semibold">Testimonial</span>
            <div className="w-8 h-[1px] bg-brand-orange"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-light">
            What Our <span className="italic text-white/80">Customers Say</span>
          </h2>
        </div>

        <div className="relative min-h-[250px] flex items-center justify-center mt-12">
          <Quote size={120} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 z-0" strokeWidth={0.5} />
          
          <div className="relative flex flex-col items-center justify-center z-10">
            <p className="text-xl md:text-2xl font-serif font-light leading-relaxed text-white/90 mb-10 max-w-4xl italic">
              "Aero-Casters provided a better long-term cost solution than disassembling/reassembling our structure. We sought quotes from a few different vendors, then factored cost, technical, reputation, and prior working relationships to make a selection. It was a pleasure working with the entire AeroGo staff from design through delivery. The sales and engineering teams were all intelligent, helpful, and responsive, striving to ensure that they were providing the best overall solution for our application. These efforts resulted in a successful move."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
