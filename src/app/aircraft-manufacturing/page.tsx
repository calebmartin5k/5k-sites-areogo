import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AircraftManufacturingHero from '@/components/AircraftManufacturingHero';
import AircraftManufacturingIntro from '@/components/AircraftManufacturingIntro';
import AircraftManufacturingFeatures from '@/components/AircraftManufacturingFeatures';
import ContactProblemSolver from '@/components/ContactProblemSolver';
import AircraftManufacturingTestimonial from '@/components/AircraftManufacturingTestimonial';
import AircraftManufacturingClients from '@/components/AircraftManufacturingClients';

export default function AircraftManufacturingPage() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main font-sans selection:bg-brand-orange selection:text-white">
      <Header />
      <main>
        <AircraftManufacturingHero />
        <AircraftManufacturingIntro />
        <AircraftManufacturingFeatures />
        <ContactProblemSolver />
        <AircraftManufacturingTestimonial />
        <AircraftManufacturingClients />
      </main>
      <Footer />
    </div>
  );
}
