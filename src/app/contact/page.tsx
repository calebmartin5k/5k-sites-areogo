import Header from '../../components/Header';
import ContactSection from '../../components/ContactSection';
import ContactProblemSolver from '../../components/ContactProblemSolver';
import ApplicationAnalysis from '../../components/ApplicationAnalysis';
import MapSection from '../../components/MapSection';
import Testimonials from '../../components/Testimonials';
import Footer from '../../components/Footer';

export default function Contact() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main font-sans selection:bg-brand-orange selection:text-white">
      <Header />
      <main>
        <ContactSection />
        <ContactProblemSolver />
        <ApplicationAnalysis />
        <MapSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
