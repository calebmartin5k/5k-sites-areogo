import Header from '../../components/Header';
import AircraftHero from '../../components/AircraftHero';
import AircraftFeatures from '../../components/AircraftFeatures';
import ProblemSolver from '../../components/ProblemSolver';
import Footer from '../../components/Footer';

export default function AircraftPage() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main font-sans selection:bg-brand-orange selection:text-white">
      <Header />
      <main>
        <AircraftHero />
        <AircraftFeatures />
        <ProblemSolver />
      </main>
      <Footer />
    </div>
  );
}
