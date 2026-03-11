"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SingleTestimonialProps {
  quote: string;
}

export default function SingleTestimonial({ quote }: SingleTestimonialProps) {
  const containerRef = useRef<HTMLDivElement>(null);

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
      
      gsap.from('.test-quote', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power2.out'
      });
    }, containerRef);

    return () => ctx.revert();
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

        <div className="test-quote relative flex items-center justify-center mt-12 py-12">
          <Quote size={120} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 z-0" strokeWidth={0.5} />
          
          <div className="relative z-10 flex flex-col items-center justify-center">
            <p className="text-2xl md:text-3xl font-serif font-light leading-relaxed text-white/90 max-w-4xl">
              {quote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
