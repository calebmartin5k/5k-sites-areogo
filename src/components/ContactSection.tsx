"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Clock, Printer } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-element', {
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
    <section ref={containerRef} className="pt-40 pb-32 bg-bg-dark relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="contact-element flex justify-center mb-8">
            <Mail size={32} className="text-brand-orange opacity-80" strokeWidth={1} />
          </div>
          <h1 className="contact-element text-5xl md:text-7xl font-serif font-light mb-6">
            Contact <span className="italic text-brand-orange">Us</span>
          </h1>
          <p className="contact-element text-text-muted font-light text-lg">
            Can't find what you are looking for? Get in touch with us!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Information */}
          <div className="lg:col-span-4 space-y-12">
            <div className="contact-element">
              <h3 className="text-xl font-serif font-light mb-6 text-white border-b border-white/10 pb-4">
                Corporate Headquarters
              </h3>
              <div className="space-y-6 text-text-muted font-light">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="text-brand-orange mt-1 shrink-0" />
                  <div>
                    <strong className="block text-white font-medium mb-1">AeroGo, Inc.</strong>
                    1170 Andover Park W<br />
                    Seattle, WA 98188
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={20} className="text-brand-orange mt-1 shrink-0" />
                  <div>
                    <strong className="block text-white font-medium mb-1">Hours:</strong>
                    Monday – Friday<br />
                    7:00 AM – 4:00 PM (Pacific Time Zone)
                  </div>
                </div>
                <div className="pt-4">
                  <a href="#" className="inline-block px-8 py-3 border border-white/20 text-white text-xs tracking-[0.15em] uppercase font-semibold hover:bg-brand-orange hover:border-brand-orange transition-all duration-300">
                    Get a Quote
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-element">
              <h3 className="text-xl font-serif font-light mb-6 text-white border-b border-white/10 pb-4">
                General Contact
              </h3>
              <div className="space-y-6 text-text-muted font-light">
                <div className="flex items-center gap-4">
                  <Phone size={20} className="text-brand-orange shrink-0" />
                  <div>
                    <span className="text-xs tracking-[0.1em] uppercase block mb-1">Toll-Free</span>
                    <a href="tel:1-800-426-4757" className="text-white hover:text-brand-orange transition-colors">
                      1-800-426-4757
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone size={20} className="text-brand-orange shrink-0" />
                  <div>
                    <span className="text-xs tracking-[0.1em] uppercase block mb-1">Phone</span>
                    <a href="tel:206-558-5777" className="text-white hover:text-brand-orange transition-colors">
                      206-558-5777
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Printer size={20} className="text-brand-orange shrink-0" />
                  <div>
                    <span className="text-xs tracking-[0.1em] uppercase block mb-1">Fax</span>
                    <span className="text-white">(001) 206-575-3505</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8 bg-bg-card p-8 md:p-12 border border-white/5 contact-element">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              <div className="relative group">
                <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">First Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                  placeholder="John"
                />
              </div>
              <div className="relative group">
                <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">Last Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                  placeholder="Doe"
                />
              </div>
              <div className="relative group">
                <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">Phone</label>
                <input 
                  type="tel" 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div className="relative group">
                <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                  placeholder="john@example.com"
                />
              </div>
              <div className="relative group">
                <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">Company Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                  placeholder="Acme Corp"
                />
              </div>
              <div className="relative group">
                <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">Location</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light"
                  placeholder="City, State"
                />
              </div>
              
              <div className="md:col-span-2 relative group">
                <label className="block text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">How can we help you?</label>
                <textarea 
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-brand-orange transition-colors placeholder-white/20 font-light resize-none"
                  placeholder="Tell us about your project or inquiry..."
                ></textarea>
              </div>

              <div className="md:col-span-2 relative group mt-4">
                <label className="block text-sm font-serif font-light text-white mb-4">May we ask how you heard about AeroGo?</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    'Web search',
                    'Referral',
                    'Article',
                    'Tradeshow',
                    'Used the equipment before',
                    'Other'
                  ].map((option) => (
                    <div key={option} className="flex items-center gap-3">
                      <input 
                        type="checkbox" 
                        id={`referral-${option.toLowerCase().replace(/\s+/g, '-')}`}
                        name="referral"
                        value={option}
                        className="accent-brand-orange w-4 h-4"
                      />
                      <label 
                        htmlFor={`referral-${option.toLowerCase().replace(/\s+/g, '-')}`} 
                        className="text-sm text-text-muted font-light cursor-pointer hover:text-white transition-colors"
                      >
                        {option}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 flex items-start gap-4 mt-4">
                <input 
                  type="checkbox" 
                  id="mailing-list"
                  className="mt-1 accent-brand-orange"
                />
                <label htmlFor="mailing-list" className="text-sm text-text-muted font-light cursor-pointer">
                  For details on product updates & news, join our mailing list
                </label>
              </div>

              <div className="md:col-span-2 text-xs text-text-muted/60 font-light">
                By filling out this information, you agree to receive additional content and communication from AeroGo, Inc.
              </div>
              
              <div className="md:col-span-2 flex justify-start mt-4">
                <button 
                  type="button"
                  className="px-12 py-4 border border-brand-orange bg-brand-orange/10 text-brand-orange text-sm tracking-[0.15em] uppercase font-semibold hover:bg-brand-orange hover:text-white transition-all duration-500"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
