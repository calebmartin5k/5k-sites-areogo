"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ApplicationAnalysis() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.analysis-element', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-bg-dark relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 analysis-element">
            <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
              Application Analysis <span className="italic text-brand-orange">Form</span>
            </h2>
            <p className="text-text-muted font-light text-lg mb-8">
              Let AeroGo help you provide the best load moving solution for your next move.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#" className="px-6 py-3 border border-white/20 text-white text-xs tracking-[0.15em] uppercase font-semibold hover:bg-brand-orange hover:border-brand-orange transition-all duration-300">
                English
              </a>
              <a href="#" className="px-6 py-3 border border-white/20 text-white text-xs tracking-[0.15em] uppercase font-semibold hover:bg-brand-orange hover:border-brand-orange transition-all duration-300">
                Espanol
              </a>
              <a href="#" className="px-6 py-3 border border-white/20 text-white text-xs tracking-[0.15em] uppercase font-semibold hover:bg-brand-orange hover:border-brand-orange transition-all duration-300">
                Deutsch
              </a>
              <a href="#" className="px-6 py-3 border border-white/20 text-white text-xs tracking-[0.15em] uppercase font-semibold hover:bg-brand-orange hover:border-brand-orange transition-all duration-300">
                Arabic
              </a>
            </div>
          </div>
          
          <div className="order-1 md:order-2 analysis-element relative">
            <div className="absolute inset-0 bg-brand-orange/10 -translate-x-4 translate-y-4 -z-10"></div>
            <img 
              src="https://www.aerogo.com/wp-content/uploads/2021/09/application_analysis_form_image.jpg" 
              alt="Application Analysis Form" 
              className="w-full h-auto object-cover border border-white/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
