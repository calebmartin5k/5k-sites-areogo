import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Analyzer from '../../components/Analyzer';

export default function AnalyzerPage() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main font-sans selection:bg-brand-orange selection:text-white flex flex-col">
      <Header />
      <main className="flex-1 pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-brand-orange"></div>
              <h2 className="text-brand-orange tracking-[0.2em] uppercase text-sm font-semibold">
                Self-Service Tool
              </h2>
              <div className="w-12 h-[1px] bg-brand-orange"></div>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-light mb-4">
              Air Film Feasibility Analyzer
            </h1>
            <p className="text-text-muted max-w-2xl mx-auto">
              Demystify air film technology and get immediate technical validation. Enter your specific load and floor parameters to receive a preliminary system configuration.
            </p>
          </div>
          
          <Analyzer />
        </div>
      </main>
      <Footer />
    </div>
  );
}
