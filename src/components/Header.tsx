"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Menu } from 'lucide-react';

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        headerRef.current?.classList.add('bg-bg-dark/90', 'backdrop-blur-md', 'border-b', 'border-white/10');
      } else {
        headerRef.current?.classList.remove('bg-bg-dark/90', 'backdrop-blur-md', 'border-b', 'border-white/10');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12 flex items-center justify-between"
    >
      <div className="flex items-center gap-8">
        <a href="/" className="block">
          <img 
            src="/aerogo.png" 
            alt="AeroGo Logo" 
            className="h-8" 
          />
        </a>
      </div>

      <nav className="hidden lg:flex items-center gap-8 text-sm tracking-[0.1em] uppercase font-medium">
        <a href="/500-5000-lbs" className="hover:text-brand-orange transition-colors">Weight</a>
        <a href="/aircraft" className="hover:text-brand-orange transition-colors">Aircraft</a>
        <a href="/aircraft-manufacturing" className="hover:text-brand-orange transition-colors">Industries</a>
        <a href="/products" className="hover:text-brand-orange transition-colors">Products</a>
        <div className="relative group py-4">
          <a href="/tools" className="hover:text-brand-orange transition-colors flex items-center gap-1">
            Tools
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </a>
          <div className="absolute top-full left-0 w-64 bg-bg-dark border border-white/10 rounded-sm shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
            <a href="/tools" className="block px-4 py-2 hover:text-brand-orange hover:bg-white/5">Tools Overview</a>
            <a href="/analyzer" className="block px-4 py-2 hover:text-brand-orange hover:bg-white/5">Feasibility Analyzer (Client)</a>
            <a href="/quote-orchestrator" className="block px-4 py-2 hover:text-brand-orange hover:bg-white/5">Quote Orchestrator (Internal)</a>
          </div>
        </div>
        <a href="/about-aerogo" className="hover:text-brand-orange transition-colors">About</a>
        <a href="/contact" className="hover:text-brand-orange transition-colors">Contact</a>
      </nav>

      <div className="flex items-center gap-6">
        <a href="tel:+18665370153" className="hidden md:block text-sm tracking-widest hover:text-brand-orange transition-colors">
          +1-866-537-0153
        </a>
        <button className="md:hidden text-white">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
}

