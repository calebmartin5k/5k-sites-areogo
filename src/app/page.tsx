import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import AboutSection from '../components/AboutSection';
import ProblemSolver from '../components/ProblemSolver';
import News from '../components/News';
import MapSection from '../components/MapSection';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main font-sans selection:bg-brand-orange selection:text-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <AboutSection />
        <ProblemSolver />
        <News />
        <MapSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
