"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AircraftManufacturingIntro() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.intro-content', {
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

  const benefits = [
    'Maximize floor space utilization without restricting assembly flow to a fixed path',
    'Omnidirectional movement and 360° rotation',
    'No limit to load size, weight, or range of movement',
    'Independent movement eliminates first-in, first-out requirements',
    'Clean Environments',
    'Specialized material compatibility requirements'
  ];

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <div className="text-center max-w-4xl mx-auto mb-16 intro-content">
        <h2 className="text-3xl md:text-5xl font-serif font-light mb-8">
          Taking Aircraft Load Moving to New Heights
        </h2>
        <div className="w-24 h-[1px] bg-brand-orange mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
        <div className="intro-content space-y-6 text-text-muted font-light leading-relaxed">
          <p>
            Imagine gliding an entire airliner jet in any direction using only the untapped potential of air. In the aviation industry, balancing weight and aerodynamics is crucial – and the margin for error is razor-thin. The AeroGo Air Caster System is a game-changer for handling critical aircraft components and heavy equipment loads like fuselage sections, wing assemblies, landing gears, and engine modules. AeroGo air casters are designed for maximum load distribution and fulfill ISO quality standards, which is imperative in an industry governed by strict maintenance and safety protocols.
          </p>
          <p>
            Even in confined spaces, the low-pressure footprint allows for omnidirectional maneuverability and precise positioning while ensuring floor surface conditions are preserved, drastically improving operational performance and reducing the risk of costly errors or delays. AeroGo's innovative, zero-emission hovercraft technology aligns with industry sustainability goals, revolutionizing the way aviation hangers and assembly lines around the world produce, manage, and protect their sensitive, high-value assets.
          </p>
        </div>

        <div className="intro-content bg-bg-card border border-white/5 p-8 lg:p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 -skew-x-12 translate-x-10 -translate-y-10 group-hover:bg-brand-blue/10 transition-colors duration-500"></div>
          <h3 className="text-xl font-serif mb-6 text-white">Key Benefits</h3>
          <ul className="space-y-4 relative z-10">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 shrink-0"></div>
                <span className="text-text-muted font-light text-sm md:text-base">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
