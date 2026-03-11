"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.2
      });
      gsap.from('.hero-line', {
        scaleX: 0,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.inOut',
        delay: 0.5
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/aero-hero.png" 
          alt="Heavy Load Moving" 
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/90 via-bg-dark/70 to-bg-dark"></div>
      </div>

      {/* Decorative Lines */}
      <div className="absolute top-0 left-12 w-[1px] h-full bg-white/10 z-0 hidden lg:block"></div>
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/10 z-0 hidden lg:block"></div>
      <div className="hero-line absolute top-1/4 left-0 w-full h-[1px] bg-white/5 z-0 origin-left"></div>
      <div className="hero-line absolute bottom-1/4 left-0 w-full h-[1px] bg-white/5 z-0 origin-right"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
        <div ref={textRef} className="max-w-4xl">
          <div className="hero-text flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-[1px] bg-brand-orange"></div>
            <h2 className="text-brand-orange tracking-[0.2em] uppercase text-sm md:text-base font-semibold">
              AeroGo Air Casters & Load Movement Systems
            </h2>
            <div className="w-12 h-[1px] bg-brand-orange"></div>
          </div>
          <h1 className="hero-text text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-tight mb-8">
            Need to move something <br/>
            <span className="italic text-white/80">unbalanced?</span>
          </h1>
          <div className="hero-text flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-brand-orange text-white text-sm tracking-[0.15em] uppercase font-semibold hover:bg-white hover:text-brand-orange transition-all duration-300"
            >
              Talk to an Engineer Now
            </a>
            <a 
              href="#technology" 
              className="px-8 py-4 border border-white/30 text-white text-sm tracking-[0.15em] uppercase font-semibold hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              See It In Action
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 hero-text">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </div>
  );
}
