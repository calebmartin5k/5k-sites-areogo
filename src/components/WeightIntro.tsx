"use client";
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  { type: 'image', src: 'https://www.aerogo.com/wp-content/uploads/2022/04/weight-500-5000-lbs-gallery-1.jpg' },
  { type: 'image', src: 'https://www.aerogo.com/wp-content/uploads/2022/04/weight-500-5000-lbs-gallery-2.jpg' },
  { type: 'video', src: 'https://player.vimeo.com/video/155893230?h=96f2d9aec5&color=ff9933&title=0&byline=0&portrait=0' },
  { type: 'image', src: 'https://www.aerogo.com/wp-content/uploads/2022/04/weight-500-5000-lbs-gallery-3.jpg' },
  { type: 'video', src: 'https://www.youtube-nocookie.com/embed/WkWaLPNzPBM?controls=0&enablejsapi=1&origin=https://www.aerogo.com' },
  { type: 'image', src: 'https://www.aerogo.com/wp-content/uploads/2022/04/weight-500-5000-lbs-gallery-4.jpg' },
  { type: 'image', src: 'https://www.aerogo.com/wp-content/uploads/2022/04/weight-500-5000-lbs-gallery-5.jpg' }
];

export default function WeightIntro() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.intro-element', {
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

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  return (
    <section ref={containerRef} className="py-24 bg-bg-dark relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Gallery */}
          <div className="intro-element relative aspect-[16/9] w-full overflow-hidden bg-bg-card border border-white/5 rounded-sm">
            {galleryItems.map((item, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {item.type === 'image' ? (
                  <img src={item.src} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover" />
                ) : (
                  <iframe src={item.src} className="w-full h-full" frameBorder="0" allow="autoplay; fullscreen" allowFullScreen />
                )}
              </div>
            ))}
            
            {/* Gallery Controls */}
            <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/50 text-white flex items-center justify-center hover:bg-brand-orange transition-colors">
              <ChevronLeft size={24} />
            </button>
            <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/50 text-white flex items-center justify-center hover:bg-brand-orange transition-colors">
              <ChevronRight size={24} />
            </button>
            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {galleryItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-colors ${idx === currentIndex ? 'bg-brand-orange' : 'bg-white/50'}`}
                />
              ))}
            </div>
          </div>

          {/* Text Content */}
          <div className="intro-element text-text-main text-lg lg:text-xl font-light leading-relaxed">
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="w-2 h-2 mt-2.5 mr-4 bg-brand-orange shrink-0 rounded-sm"></div>
                <p>Air casters reduce friction, which reduces operator strain</p>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 mt-2.5 mr-4 bg-brand-orange shrink-0 rounded-sm"></div>
                <p>Omnidirectional movement for precise positioning</p>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 mt-2.5 mr-4 bg-brand-orange shrink-0 rounded-sm"></div>
                <p>Can be used instead of hand trucks, pallet jacks and forklifts</p>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
