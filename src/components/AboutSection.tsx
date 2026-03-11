"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const container1Ref = useRef<HTMLDivElement>(null);
  const container2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-content-1', {
        scrollTrigger: {
          trigger: container1Ref.current,
          start: 'top 75%',
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
      gsap.from('.about-image-1', {
        scrollTrigger: {
          trigger: container1Ref.current,
          start: 'top 75%',
        },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      gsap.from('.about-content-2', {
        scrollTrigger: {
          trigger: container2Ref.current,
          start: 'top 75%',
        },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
      gsap.from('.about-image-2', {
        scrollTrigger: {
          trigger: container2Ref.current,
          start: 'top 75%',
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-32 overflow-hidden relative">
      {/* Decorative lines */}
      <div className="absolute top-0 left-12 w-[1px] h-full bg-white/5 hidden lg:block"></div>
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/5 hidden lg:block"></div>

      {/* Section 1 */}
      <div ref={container1Ref} className="max-w-7xl mx-auto px-6 md:px-12 mb-40 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="about-content-1 order-2 lg:order-1 relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-brand-orange"></div>
              <span className="text-brand-orange text-xs tracking-[0.2em] uppercase font-semibold">Selection Guide</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-light leading-tight mb-8">
              How to Select the Best <br/>
              <span className="italic text-white/80">Load Movement System</span>
            </h2>
            <p className="text-text-muted text-lg font-light leading-relaxed mb-12 max-w-md">
              A selection guide to evaluate 7 critical criteria for your heavy load moving needs. Ensure safety, efficiency, and cost-effectiveness in your operations.
            </p>
            <a 
              href="https://www.aerogo.com/resource/selecting-the-right-load-handling-equipment/" 
              className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white text-sm tracking-[0.15em] uppercase font-semibold hover:bg-white hover:text-bg-dark transition-all duration-500 group"
            >
              Get The Guide
              <span className="ml-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">→</span>
            </a>
          </div>
          <div className="about-image-1 order-1 lg:order-2 relative">
            <div className="absolute -inset-4 border border-white/10 translate-x-4 translate-y-4 -z-10"></div>
            <div className="relative overflow-hidden group">
              <div className="absolute inset-0 bg-brand-blue/20 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
              <img 
                src="https://www.aerogo.com/wp-content/uploads/2022/07/Selecting-the-Right-Load-Handling-Equipment-1-1024x796.jpg" 
                alt="Selecting the Right Load Handling Equipment" 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div ref={container2Ref} className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="about-image-2 relative">
            <div className="absolute -inset-4 border border-white/10 -translate-x-4 translate-y-4 -z-10"></div>
            <div className="relative overflow-hidden group bg-white/5 p-8">
              <img 
                src="https://www.aerogo.com/wp-content/uploads/2022/07/caster-isolated.jpg" 
                alt="Air Caster Technology" 
                className="w-full h-auto object-cover mix-blend-screen transform group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </div>
          </div>
          <div className="about-content-2 lg:pl-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-brand-blue"></div>
              <span className="text-white/80 text-xs tracking-[0.2em] uppercase font-semibold">How It Works</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-light leading-tight mb-8">
              Air Casters Move Heavy <br/>
              <span className="italic text-white/80">Objects on a Film of Air</span>
            </h2>
            <p className="text-text-muted text-lg font-light leading-relaxed mb-12 max-w-md">
              Discover the technology that allows massive loads to be moved with minimal friction and effort. Our innovative solutions redefine what's possible in industrial mobility.
            </p>
            <a 
              href="https://www.aerogo.com/about/technology/" 
              className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white text-sm tracking-[0.15em] uppercase font-semibold hover:bg-white hover:text-bg-dark transition-all duration-500 group"
            >
              See It In Action
              <span className="ml-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

