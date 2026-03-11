"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContactProblemSolver() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.solver-element', {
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
    <section ref={containerRef} className="py-32 bg-bg-card relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <div className="solver-element flex justify-center mb-8">
          <img src="https://www.aerogo.com/wp-content/themes/aerogo/images/questions.png" alt="Questions" className="h-16 w-auto opacity-80" />
        </div>
        <h2 className="solver-element text-4xl md:text-6xl font-serif font-light mb-6">
          The Problem <span className="italic text-brand-orange">Solver</span>
        </h2>
        <div className="solver-element mb-12">
          <h3 className="text-2xl font-serif font-light text-white mb-2">Need Help?</h3>
          <p className="text-text-muted font-light text-lg">
            Let's Work Together Now
          </p>
        </div>
        
        <div className="solver-element flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="#"
            className="px-12 py-4 border border-white/20 text-white text-sm tracking-[0.15em] uppercase font-semibold hover:bg-brand-orange hover:border-brand-orange transition-all duration-500 w-full sm:w-auto"
          >
            Talk to an engineer
          </a>
          <a 
            href="#"
            className="px-12 py-4 border border-brand-orange bg-brand-orange/10 text-brand-orange text-sm tracking-[0.15em] uppercase font-semibold hover:bg-brand-orange hover:text-white transition-all duration-500 w-full sm:w-auto"
          >
            Request more information
          </a>
        </div>
      </div>
    </section>
  );
}
