"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutAeroGoContent() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.fade-up').forEach((element: any) => {
        gsap.from(element, {
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-24 overflow-hidden relative">
      {/* Decorative lines */}
      <div className="absolute top-0 left-12 w-[1px] h-full bg-white/5 hidden lg:block"></div>
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/5 hidden lg:block"></div>

      {/* Intro Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-32 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="fade-up order-2 lg:order-1 relative z-10">
            <p className="text-text-muted text-lg font-light leading-relaxed mb-8">
              AeroGo manufactures innovative load moving equipment, utilizing wheels and hovercraft technology, that move heavy, awkward or sensitive loads in factories. Companies large and small benefit from our skilled engineers, experienced product specialists, and worldwide dealer network.
            </p>
            <p className="text-text-muted text-lg font-light leading-relaxed mb-8">
              Our goal is to solve your specific heavy load moving problem. We work with you to find the best load movement system for your unique application – a load movement system that is safe, efficient and cost-effective.
            </p>
          </div>
          <div className="fade-up order-1 lg:order-2 relative">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://www.aerogo.com/wp-content/uploads/2022/01/about-aerogo-gallery-1.jpg" alt="AeroGo Gallery 1" className="w-full h-48 object-cover rounded-sm" />
              <img src="https://www.aerogo.com/wp-content/uploads/2022/01/about-aerogo-gallery-2.jpg" alt="AeroGo Gallery 2" className="w-full h-48 object-cover rounded-sm" />
              <img src="https://www.aerogo.com/wp-content/uploads/2022/01/about-aerogo-gallery-3.jpg" alt="AeroGo Gallery 3" className="w-full h-48 object-cover rounded-sm" />
              <img src="https://www.aerogo.com/wp-content/uploads/2022/01/about-aerogo-gallery-4.jpg" alt="AeroGo Gallery 4" className="w-full h-48 object-cover rounded-sm" />
            </div>
          </div>
        </div>
      </section>

      {/* The AeroGo Advantage */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-32 relative">
        <div className="fade-up text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">The AeroGo Advantage</h2>
          <div className="w-24 h-[1px] bg-brand-orange mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: "https://www.aerogo.com/images/1.svg",
              text: "Each project team is led by a Project Manager/Engineer who has expertise specific to the project."
            },
            {
              icon: "https://www.aerogo.com/images/4.svg",
              text: "Worldwide support network includes regional managers and distributors."
            },
            {
              icon: "https://www.aerogo.com/images/3.svg",
              text: "Our engineers are responsible for all engineering, design, technical documentation and project management functions. AeroGo’s Engineering Department also provides technical support to customers and subcontractors."
            },
            {
              icon: "https://www.aerogo.com/images/2.svg",
              text: "AeroGo is an ISO compliant manufacturer with over 45,000 square feet of aluminum and steel fabrication, mechanical and electrical assembly onsite at the Seattle headquarters location."
            }
          ].map((adv, idx) => (
            <div key={idx} className="fade-up bg-bg-card border border-white/5 p-8 flex flex-col items-center text-center hover:border-brand-orange/30 transition-colors duration-500">
              <img src={adv.icon} alt="Advantage Icon" className="w-16 h-16 mb-6" />
              <p className="text-text-muted text-sm font-light leading-relaxed">{adv.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* From Our CEO */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-32 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center bg-white/5 p-8 md:p-12 border border-white/10">
          <div className="fade-up relative">
            <img 
              src="https://www.aerogo.com/wp-content/uploads/2022/01/John-Massenburg-295x400.png" 
              alt="John Massenburg" 
              className="w-full max-w-sm mx-auto object-cover"
            />
          </div>
          <div className="fade-up">
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-8">From Our CEO</h2>
            <blockquote className="text-xl font-light italic leading-relaxed text-white/90 mb-8 border-l-2 border-brand-orange pl-6">
              “AeroGo is customer-focused and committed to delivering consistent, quality products. We drive continuous improvement and ensure best-practice processes are in place by retaining ISO 9001 certification. AeroGo maintains a dynamic and interactive management style to optimize communication and allow great flexibility in meeting the requirements of our customers. Managers are active participants in every program, from inception to installation, training and operation in the customer’s facilities.”
            </blockquote>
            <p className="text-brand-orange tracking-[0.15em] uppercase text-sm font-semibold">
              JOHN MASSENBURG, CEO, AEROGO
            </p>
          </div>
        </div>
      </section>

      {/* That's the AeroGo Difference */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-32 relative space-y-24 md:space-y-32">
        {/* Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="fade-up order-2 lg:order-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[1px] bg-brand-orange"></div>
              <span className="text-brand-orange text-xs tracking-[0.2em] uppercase font-semibold">The Standard</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">That’s the AeroGo Difference</h2>
            <p className="text-text-muted text-lg font-light leading-relaxed mb-8">
              AeroGo is the preferred vendor and manufacturer of load moving systems and air caster products worldwide.
            </p>
          </div>
          <div className="fade-up order-1 lg:order-2 relative group">
            <div className="absolute -inset-4 bg-brand-orange/5 translate-x-4 translate-y-4 -z-10 rounded-sm"></div>
            <img 
              src="https://www.aerogo.com/wp-content/uploads/2022/01/thats-the-aerogo-difference.jpg" 
              alt="AeroGo Difference" 
              className="w-full h-auto object-cover border border-white/10 shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="fade-up order-1 lg:order-1 relative group">
            <div className="absolute -inset-4 bg-brand-blue/10 -translate-x-4 translate-y-4 -z-10 rounded-sm"></div>
            <img 
              src="https://www.aerogo.com/wp-content/uploads/2022/01/an-award-winning-company.jpg" 
              alt="Award Winning Company" 
              className="w-full h-auto object-cover border border-white/10 shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
          <div className="fade-up order-2 lg:order-2 lg:pl-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-white/80 text-xs tracking-[0.2em] uppercase font-semibold">Our History</span>
              <div className="w-8 h-[1px] bg-brand-blue"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-6">An Award Winning Company Since 1967</h2>
            <p className="text-text-muted text-lg font-light leading-relaxed">
              AeroGo products have helped move and position equipment of all sizes and weights, safely and efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* Proud Member Of */}
      <div className="bg-white w-full py-24 mt-16">
        <section className="max-w-7xl mx-auto px-6 md:px-12 relative">
          <div className="fade-up text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-6 text-bg-dark">Proud Member Of</h2>
            <div className="w-24 h-[1px] bg-brand-orange mx-auto"></div>
          </div>
          <div className="fade-up flex flex-wrap justify-center items-center gap-10 md:gap-16">
            <img src="https://www.aerogo.com/wp-content/uploads/2022/01/awb-logo.png" alt="AWB" className="h-10 md:h-14 object-contain mix-blend-multiply opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105 transform cursor-pointer" />
            <img src="https://www.aerogo.com/wp-content/uploads/2022/01/mhi-logo.png" alt="MHI" className="h-10 md:h-14 object-contain mix-blend-multiply opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105 transform cursor-pointer" />
            <img src="https://www.aerogo.com/wp-content/uploads/2016/01/modular-building-logo.jpg" alt="Modular Buildings" className="h-10 md:h-14 object-contain mix-blend-multiply opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105 transform cursor-pointer" />
            <img src="https://www.aerogo.com/wp-content/uploads/2016/01/scra-logo-1.jpg" alt="SCRA 1" className="h-10 md:h-14 object-contain mix-blend-multiply opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105 transform cursor-pointer" />
            <img src="https://www.aerogo.com/wp-content/uploads/2016/01/scra-logo-2.jpg" alt="SCRA 2" className="h-10 md:h-14 object-contain mix-blend-multiply opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105 transform cursor-pointer" />
            <img src="https://www.aerogo.com/wp-content/uploads/2022/01/tappi-logo.jpg" alt="TAPPI" className="h-10 md:h-14 object-contain mix-blend-multiply opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105 transform cursor-pointer" />
            <img src="https://www.aerogo.com/wp-content/uploads/2023/05/sia-logo-copy.jpg" alt="SIA" className="h-10 md:h-14 object-contain mix-blend-multiply opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-105 transform cursor-pointer" />
          </div>
        </section>
      </div>
    </div>
  );
}
