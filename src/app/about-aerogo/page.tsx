import Header from '../../components/Header';
import Footer from '../../components/Footer';
import AboutAeroGoHero from '../../components/AboutAeroGoHero';
import AboutAeroGoContent from '../../components/AboutAeroGoContent';

export default function AboutAeroGo() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main font-sans selection:bg-brand-orange selection:text-white">
      <Header />
      <main>
        <AboutAeroGoHero />
        <AboutAeroGoContent />
      </main>
      <Footer />
    </div>
  );
}
