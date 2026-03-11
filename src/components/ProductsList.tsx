"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    title: 'Air Caster Rigging System',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-acrs.jpg',
    link: 'https://www.aerogo.com/products/air-caster-rigging-system/'
  },
  {
    title: 'Air Cushion Vehicle',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-Air-Cushion-Vehicle.jpg',
    link: 'https://www.aerogo.com/products/air-cushion-vehicles/'
  },
  {
    title: 'Transfer Cart',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-Transfer-Cart.jpg',
    link: 'https://www.aerogo.com/products/transporter-transfer-cart/'
  },
  {
    title: 'Air Pallet / Aero-Pallet',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-Aero-Pallet.jpg',
    link: 'https://www.aerogo.com/products/aero-pallet/'
  },
  {
    title: 'Air Plank / Aero-Plank',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-Aero-Plank.jpg',
    link: 'https://www.aerogo.com/products/aero-plank/'
  },
  {
    title: 'Embedded Systems',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-Embedded-Systems.jpg',
    link: 'https://www.aerogo.com/products/embedded-systems/'
  },
  {
    title: 'Custom Load Movement Solutions',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-Customized-Moving-Solutions.jpg',
    link: 'https://www.aerogo.com/products/customized-systems/'
  },
  {
    title: 'Roll Handling',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-roll-handling.jpg',
    link: 'https://www.aerogo.com/products/roll-and-reel-handling/'
  },
  {
    title: 'Power Drive / Aero-Drive',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-aerp-drive.jpg',
    link: 'https://www.aerogo.com/products/power-drives/'
  },
  {
    title: 'Aero-Casters / Air Casters',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-aero-casters.jpg',
    link: 'https://www.aerogo.com/products/aero-casters/'
  },
  {
    title: 'Air Caster Replacements',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-Air-Caster-Replacements.jpg',
    link: 'https://www.aerogo.com/products/air-caster-replacements/'
  },
  {
    title: 'Accessories',
    image: 'https://www.aerogo.com/wp-content/uploads/2022/01/all-products-accessories.jpg',
    link: 'https://www.aerogo.com/products/accessories/'
  }
];

export default function ProductsList() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.product-card', 
        {
          y: 50,
          opacity: 0,
        },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out'
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
        <div className="absolute -inset-8 bg-white/5 backdrop-blur-sm -z-10 hidden md:block"></div>
        
        {products.map((product, index) => (
          <div 
            key={index} 
            className="product-card group bg-bg-card border border-white/5 overflow-hidden hover:border-brand-orange/30 transition-all duration-500 flex flex-col h-full relative"
          >
            {/* Decorative background elements */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>
            <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"></div>
            
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20"></div>
            <div className="relative h-64 overflow-hidden bg-white">
              <div className="absolute inset-0 bg-brand-blue/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-contain p-4 transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow relative">
              <h3 className="text-xl font-serif mb-6 text-white group-hover:text-brand-orange transition-colors">
                {product.title}
              </h3>
              <a 
                href={product.link} 
                className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-white group-hover:text-brand-orange transition-colors mt-auto"
              >
                Go to Product Page <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
