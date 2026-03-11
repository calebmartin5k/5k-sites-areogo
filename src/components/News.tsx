"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const newsItems = [
  {
    title: 'AeroGo air cushion vehicles are integral to the new First Mode factory in Seattle',
    excerpt: 'The vehicles contribute to their workflow automation. The company manufactures zero-emission products for heavy duty applications in mining and rail.',
    link: 'https://www.aerogo.com/aerogo-air-cushion-vehicles-are-integral-to-the-new-first-mode-factory-in-seattle/'
  },
  {
    title: 'How to Select the Right Load Movement System – Podcast Now Available',
    excerpt: 'AeroGo launched a new seven-episode podcast called "Select the Right Load Movement System." The podcast addresses critical questions to consider when determining the best method to move heavy objects in industrial settings.',
    link: 'https://www.aerogo.com/how-to-select-the-right-load-movement-system-podcast-now-available/'
  }
];

export default function News() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.news-item', {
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

  return (
    <section ref={containerRef} className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
      {/* Decorative lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-white/10"></div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
        <div>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-brand-orange"></div>
            <span className="text-brand-orange text-xs tracking-[0.2em] uppercase font-semibold">Updates</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-light">
            Latest <span className="italic text-white/80">News</span>
          </h2>
        </div>
        <a 
          href="#" 
          className="text-xs tracking-widest uppercase font-semibold text-text-muted hover:text-white transition-colors border-b border-transparent hover:border-white pb-1 group flex items-center gap-2"
        >
          View All News
          <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">→</span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {newsItems.map((item, index) => (
          <a 
            key={index} 
            href={item.link}
            className="news-item group block border-t border-white/10 pt-8 hover:border-brand-orange transition-colors duration-500 relative"
          >
            <div className="absolute top-0 left-0 w-0 h-[1px] bg-brand-orange group-hover:w-full transition-all duration-700 ease-out"></div>
            <h3 className="text-2xl font-serif mb-6 group-hover:text-brand-orange transition-colors duration-500 leading-snug">
              {item.title}
            </h3>
            <p className="text-text-muted text-base leading-relaxed font-light">
              {item.excerpt}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

