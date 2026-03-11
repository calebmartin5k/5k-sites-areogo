"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Key } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ProblemSolver() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.form-element', {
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
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="form-element flex justify-center mb-8">
            <Key size={32} className="text-brand-orange opacity-80" strokeWidth={1} />
          </div>
          <h2 className="form-element text-4xl md:text-6xl font-serif font-light mb-6">
            The Problem <span className="italic text-brand-orange">Solver</span>
          </h2>
          <p className="form-element text-text-muted font-light text-lg">
            Need help? Let's work together now. Fill out the form below or talk to an engineer directly.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            <div className="form-element relative group">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">What are you moving?</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                placeholder="Describe your load"
              />
            </div>
            <div className="form-element relative group">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">How much does it weigh?</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                placeholder="e.g., 50,000 lbs"
              />
            </div>
            <div className="form-element relative group">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">Your Name</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                placeholder="John Doe"
              />
            </div>
            <div className="form-element relative group">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">Company Name</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                placeholder="Acme Corp"
              />
            </div>
            <div className="form-element relative group">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">Contact Email</label>
              <input 
                type="email" 
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                placeholder="john@example.com"
              />
            </div>
            <div className="form-element relative group">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">Contact Phone</label>
              <input 
                type="tel" 
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                placeholder="(555) 123-4567"
              />
            </div>
            
            <div className="form-element md:col-span-2 flex justify-center mt-12">
              <button 
                type="button"
                className="px-12 py-4 border border-white/20 text-white text-sm tracking-[0.15em] uppercase font-semibold hover:bg-brand-orange hover:border-brand-orange transition-all duration-500"
              >
                Let's Work Together
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
