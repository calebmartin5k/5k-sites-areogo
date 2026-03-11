import React from 'react';
import { Facebook, Linkedin, Instagram, Rss } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bg-dark border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          
          <div className="lg:col-span-1">
            <div className="inline-block mb-6">
              <img 
                src="/aerogo.png" 
                alt="AeroGo Logo" 
                className="h-8" 
              />
            </div>
            <p className="text-text-muted text-xs tracking-widest uppercase mb-4">
              Innovative Load Moving Solutions
            </p>
          </div>

          <div className="lg:col-span-1">
            <h5 className="text-white font-serif text-lg mb-6">Contact Us</h5>
            <a href="tel:+12065585777" className="block text-text-muted hover:text-brand-orange transition-colors mb-2">
              206-558-5777
            </a>
            <a href="tel:+18665370153" className="block text-text-muted hover:text-brand-orange transition-colors">
              1-866-537-0153
            </a>
          </div>

          <div className="lg:col-span-1">
            <h5 className="text-white font-serif text-lg mb-6">Follow Us</h5>
            <div className="flex gap-4">
              <a href="/" className="text-text-muted hover:text-brand-orange transition-colors">
                <Facebook size={20} />
              </a>
              <a href="/" className="text-text-muted hover:text-brand-orange transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="/" className="text-text-muted hover:text-brand-orange transition-colors">
                <Instagram size={20} />
              </a>
              <a href="/" className="text-text-muted hover:text-brand-orange transition-colors">
                <Rss size={20} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h5 className="text-white font-serif text-lg mb-6">Support</h5>
            <button className="flex items-center gap-3 text-text-muted hover:text-brand-orange transition-colors group">
              <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-brand-orange transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              </span>
              Live Chat
            </button>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white/5 p-6 rounded-sm border border-white/10">
              <div className="flex items-center gap-4 mb-4">
                <img src="https://www.aerogo.com/wp-content/themes/aerogo/images/iso-cert.png" alt="ISO" className="h-8" />
                <img src="https://www.aerogo.com/wp-content/themes/aerogo/images/made-in-usa-01-2.svg" alt="Made in USA" className="h-8" />
              </div>
              <p className="text-xs text-text-muted">
                <strong className="text-white">ISO 9001</strong><br/>
                Certificate #FM588888
              </p>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <div className="flex gap-4">
            <a href="/" className="hover:text-white transition-colors">Terms of Use</a>
            <span>|</span>
            <a href="/" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
          <p>© {new Date().getFullYear()} AeroGo Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

