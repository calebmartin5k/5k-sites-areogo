"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const caseStudies = [
  {
    title: 'Aero-Pallet',
    productLink: 'https://www.aerogo.com/products/aero-pallet/',
    videoLink: 'https://vimeo.com/155612631',
    images: [
      'https://www.aerogo.com/wp-content/uploads/2022/02/manufacturing-product-image-aero-pallet.jpg',
      'https://www.aerogo.com/wp-content/uploads/2022/04/weight-case-study-aero-pallet-1024x641.jpg'
    ]
  },
  {
    title: 'Aero-Plank',
    productLink: 'https://www.aerogo.com/products/aero-plank/',
    videoLink: 'https://vimeo.com/206133223',
    images: [
      'https://www.aerogo.com/wp-content/uploads/2022/02/manufacturing-product-image-aero-plank.jpg',
      'https://www.aerogo.com/wp-content/uploads/2022/06/weight-case-study-aero-plank-w.jpg'
    ]
  },
  {
    title: 'Air Caster Rigging System',
    productLink: 'https://www.aerogo.com/products/air-caster-rigging-system/',
    videoLink: 'https://vimeo.com/155893230',
    images: [
      'https://www.aerogo.com/wp-content/uploads/2022/02/manufacturing-product-image-air-caster-rigging-system.jpg',
      'https://www.aerogo.com/wp-content/uploads/2022/06/weight-case-study-air-caster-rigging2.jpg'
    ]
  },
  {
    title: 'Embedded System',
    productLink: 'https://www.aerogo.com/products/embedded-systems/',
    videoLink: 'https://vimeo.com/222525499',
    images: [
      'https://www.aerogo.com/wp-content/uploads/2022/02/manufacturing-product-image-embedded-system.jpg',
      'https://www.aerogo.com/wp-content/uploads/2022/06/weight-case-study-embedded-system2.jpg'
    ]
  }
];

export default function WeightCaseStudies() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cs-header', 
        { y: 30, opacity: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out'
        }
      );

      gsap.utils.toArray('.cs-item').forEach((item: any) => {
        gsap.fromTo(item, 
          { y: 50, opacity: 0 },
          {
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out'
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-bg-card relative border-t border-white/5 overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:48px_48px] opacity-30 pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center mb-24 cs-header">
          <div className="w-12 h-[2px] bg-brand-orange mb-6"></div>
          <h2 className="text-4xl md:text-6xl font-serif text-center text-white">
            500-5,000 lbs. <span className="italic text-white/80">Case Studies</span>
          </h2>
        </div>
        
        <div className="space-y-16">
          {caseStudies.map((study, idx) => (
            <div key={idx} className="cs-item group relative bg-bg-dark border border-white/10 rounded-2xl overflow-hidden hover:border-brand-orange/40 transition-all duration-500 shadow-2xl">
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>
              
              <div className="flex flex-col lg:flex-row min-h-[400px]">
                {/* Left Content Side */}
                <div className="lg:w-1/3 p-10 lg:p-14 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/10 relative z-10 bg-white/[0.02]">
                  <h3 className="text-3xl lg:text-4xl font-serif mb-12 text-white group-hover:text-brand-orange transition-colors duration-500 leading-tight">
                    {study.title}
                  </h3>
                  
                  <div className="flex flex-col gap-4 mt-auto">
                    <a 
                      href={study.productLink} 
                      className="inline-flex items-center justify-between px-6 py-4 bg-brand-orange/10 border border-brand-orange text-brand-orange text-xs tracking-widest uppercase font-semibold hover:bg-brand-orange hover:text-white transition-all duration-300"
                    >
                      <span>Go to Product</span>
                      <ArrowRight size={16} />
                    </a>
                    <a 
                      href={study.videoLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center justify-between px-6 py-4 border border-white/20 text-white text-xs tracking-widest uppercase font-semibold hover:border-white hover:bg-white/5 transition-all duration-300"
                    >
                      <span>Watch the Video</span>
                      <Play size={16} />
                    </a>
                  </div>
                </div>

                {/* Right Images Side */}
                <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 p-6 lg:p-10 gap-6 bg-black/20 relative z-10">
                  {study.images.map((img, i) => (
                    <div key={i} className="relative overflow-hidden rounded-xl border border-white/10 bg-bg-card aspect-[4/3] group-hover:border-white/20 transition-colors duration-500">
                      <div className="absolute inset-0 bg-brand-blue/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                      <img 
                        src={img} 
                        alt={`${study.title} Image ${i + 1}`} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
