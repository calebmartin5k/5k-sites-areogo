import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PageHero from '../../components/PageHero';
import { ArrowRight, Calculator, Settings, Cpu, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function ToolsOverviewPage() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main font-sans selection:bg-brand-orange selection:text-white">
      <Header />
      <main className="pb-20">
        <PageHero 
          title="Custom Tool Capabilities"
          subtitle="Advanced Web Applications"
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16">
          <div className="bg-white/5 border border-white/10 p-8 rounded-xl mb-16 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-brand-orange"></div>
            <h2 className="text-2xl md:text-3xl font-serif text-white mb-4">A Note on These Demonstrations</h2>
            <p className="text-gray-300 text-lg leading-relaxed max-w-4xl">
              We built these tools to showcase our capability to translate complex engineering and business logic into intuitive, high-performance web applications. 
              While we don't know the exact pain points or internal processes of your organization yet, our research suggested that configuration and quotation are critical aspects of your business. 
              <strong> Our goal is to demonstrate that no matter how complex your unique needs are, we can build custom digital tools to streamline your operations and drive sales.</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Customer Facing Tool */}
            <div className="bg-bg-card border border-white/10 rounded-xl overflow-hidden hover:border-brand-orange/50 transition-colors flex flex-col">
              <div className="p-8 flex-1">
                <div className="w-14 h-14 bg-brand-orange/20 rounded-lg flex items-center justify-center mb-6 border border-brand-orange/30">
                  <Calculator className="text-brand-orange w-7 h-7" />
                </div>
                <div className="text-sm text-brand-orange font-semibold tracking-wider uppercase mb-2">Customer-Facing Tool</div>
                <h3 className="text-3xl font-serif text-white mb-4">Air Film Feasibility Analyzer</h3>
                
                <p className="text-gray-300 mb-6">
                  <strong>What it is:</strong> A self-service tool designed for your potential customers. It allows a layperson to input their basic load and environment parameters to immediately see if air caster technology is a viable solution for their facility.
                </p>
                
                <p className="text-gray-300 mb-6">
                  <strong>The Value:</strong> It demystifies complex technology for new buyers, acts as an interactive lead-generation magnet, and qualifies prospects automatically before they even pick up the phone to call your sales team.
                </p>

                <div className="bg-black/30 rounded-lg p-5 border border-white/5 mb-8">
                  <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-white/80" />
                    Try this Example Input:
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li><strong className="text-gray-200">Load Weight:</strong> 40,000 lbs</li>
                    <li><strong className="text-gray-200">Floor Surface:</strong> Smooth / Sealed Concrete</li>
                    <li><strong className="text-gray-200">Available Air:</strong> 90 PSI</li>
                    <li><strong className="text-gray-200">Result:</strong> Instant validation with a preliminary system configuration.</li>
                  </ul>
                </div>
              </div>
              <div className="p-8 pt-0 mt-auto">
                <Link href="/analyzer" className="inline-flex items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white px-6 py-3 rounded-sm font-medium transition-colors w-full justify-center">
                  Try the Analyzer <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Internal Tool */}
            <div className="bg-bg-card border border-white/10 rounded-xl overflow-hidden hover:border-brand-blue/50 transition-colors flex flex-col">
              <div className="p-8 flex-1">
                <div className="w-14 h-14 bg-brand-blue/20 rounded-lg flex items-center justify-center mb-6 border border-brand-blue/30">
                  <Settings className="text-white w-7 h-7" />
                </div>
                <div className="text-sm text-brand-blue font-semibold tracking-wider uppercase mb-2">Internal Staff Tool</div>
                <h3 className="text-3xl font-serif text-white mb-4">ETO Quote Orchestrator</h3>
                
                <p className="text-gray-300 mb-6">
                  <strong>What it is:</strong> A powerful internal dashboard for engineers and sales reps. It takes raw requirements and instantly runs them through complex engineering logic to recommend the exact caster types, drive systems, and safety flags required.
                </p>
                
                <p className="text-gray-300 mb-6">
                  <strong>The Value:</strong> It standardizes the quoting process, ensures engineering best practices are always followed, automatically generates a Bill of Materials (BOM), and provides tiered pricing instantly. This drastically reduces turnaround time for custom quotes.
                </p>

                <div className="bg-black/30 rounded-lg p-5 border border-white/5 mb-8">
                  <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-brand-orange" />
                    Try this Example Input:
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li><strong className="text-gray-200">Load Weight:</strong> 120,000 lbs</li>
                    <li><strong className="text-gray-200">Floor Type:</strong> Rough/Porous</li>
                    <li><strong className="text-gray-200">Move Frequency:</strong> Frequent</li>
                    <li><strong className="text-gray-200">Result:</strong> Automatically flags high tonnage, recommends Urethane casters, and adds a Powered Aero-Drive to the BOM.</li>
                  </ul>
                </div>
              </div>
              <div className="p-8 pt-0 mt-auto">
                <Link href="/quote-orchestrator" className="inline-flex items-center gap-2 bg-brand-blue hover:bg-blue-600 text-white px-6 py-3 rounded-sm font-medium transition-colors w-full justify-center">
                  Try the Quote Orchestrator <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
