"use client";
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "We had to move a very large crate in a very tight area, where forklifts were hard to maneuver. We got bids on similar items but AeroGo had the best setup, price, and customer service. And it was in stock.",
    author: "DETROIT REMAN WEST"
  },
  {
    quote: "We manufacture very heavy products and large in size. Our factory had a thin cement slab floor and ceilings made out of wood beams. Overhead cranes and heavy load forklifts were not an option. So we decided to move our products on air and make them fly!",
    author: "IO DATA"
  },
  {
    quote: "AeroGo is a solid company with knowledgeable folks. Very smooth process. Flexible to our needs.",
    author: "HEAVY EQUIPMENT MANUFACTURER"
  }
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.test-header', {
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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-bg-card relative border-t border-white/5 overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 -skew-x-12 translate-x-20"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-brand-orange/5 skew-x-12 -translate-x-20"></div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <div className="test-header mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-brand-orange"></div>
            <span className="text-brand-orange text-xs tracking-[0.2em] uppercase font-semibold">Testimonials</span>
            <div className="w-8 h-[1px] bg-brand-orange"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-light">
            What Our <span className="italic text-white/80">Customers Say</span>
          </h2>
        </div>

        <div className="relative min-h-[250px] flex items-center justify-center mt-12">
          <Quote size={120} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 z-0" strokeWidth={0.5} />
          
          {testimonials.map((test, index) => (
            <div 
              key={index}
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 z-10 ${
                index === currentIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
              }`}
            >
              <p className="text-2xl md:text-4xl font-serif font-light leading-relaxed text-white/90 mb-10 max-w-4xl">
                "{test.quote}"
              </p>
              <p className="text-xs tracking-[0.2em] uppercase text-brand-orange font-semibold">
                {test.author}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4 mt-16 relative z-20">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-[2px] transition-all duration-500 ${
                index === currentIndex ? 'bg-brand-orange w-12' : 'bg-white/20 hover:bg-white/50 w-6'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

