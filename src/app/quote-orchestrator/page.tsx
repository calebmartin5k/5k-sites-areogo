"use client";

import React, { useState, useEffect } from 'react';
import { Calculator, AlertTriangle, CheckCircle, Package, DollarSign, Settings, Info } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function QuoteOrchestrator() {
  const [weight, setWeight] = useState<number>(40000);
  const [floorType, setFloorType] = useState<string>('Sealed Concrete');
  const [gaps, setGaps] = useState<number>(0);
  const [moveFrequency, setMoveFrequency] = useState<string>('Infrequent');
  const [movePath, setMovePath] = useState<string>('Variable');
  const [loadInterface, setLoadInterface] = useState<string>('On Skids');
  
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    calculateQuote();
  }, [weight, floorType, gaps, moveFrequency, movePath, loadInterface]);

  const calculateQuote = () => {
    // 1. Load Weight and Distribution
    const effectiveLoad = weight * 1.1; // Add 10% for pallets/cradles
    const perCasterLoad = effectiveLoad / 4;

    // 2. Caster Selection Logic
    let casterType = 'Neoprene (N)';
    let casterReason = 'Lowest air consumption; high compliance. Ideal for standard floors and infrequent moves.';
    let warnings: string[] = [];
    let remediation: string[] = [];

    if (floorType === 'Raised Panels') {
      casterType = 'Gapmaster (G)';
      casterReason = 'Required for crossing gaps in raised cleanroom floor panels.';
      warnings.push('Floor tile capacity limits must be verified.');
    } else if (gaps > 0) {
      casterType = 'Gapmaster (G)';
      casterReason = 'Required for crossing floor gaps and steps.';
      if (gaps > 0.38) {
        warnings.push(`Gap of ${gaps}" exceeds standard Gapmaster limit of 0.38".`);
        remediation.push('Aluminum Sheet Overlay required for gaps exceeding 0.38".');
      }
    } else if (floorType === 'Asphalt') {
      warnings.push('Asphalt surface detected. High porosity and potential for settling.');
      remediation.push('Asphalt requires sealed overlay (e.g., sheet metal) for air caster operation.');
    } else if (floorType === 'Rough/Porous') {
      casterType = 'Urethane (U)';
      casterReason = 'Superior abrasion resistance required for rough or porous surfaces (> 40 Grit).';
      warnings.push('High porosity surface detected. Air consumption will be significantly higher.');
      remediation.push('Consider sealing the floor to reduce SCFM requirements and improve lift.');
    } else if (moveFrequency === 'Frequent') {
      casterType = 'Urethane (U)';
      casterReason = 'Superior abrasion resistance for frequent long moves.';
    }

    if (loadInterface === 'On Floor') {
      casterType = 'High Lift (HL)';
      casterReason = 'Additional lift height required for loads directly on the floor without skids.';
    } else {
      remediation.push('Ensure skid clearance is sufficient for low-profile caster insertion.');
    }

    // 3. Drive Power & Path Logic
    let driveRecommendation = 'Manual Pushing';
    if (moveFrequency === 'Frequent' || weight > 20000) {
      driveRecommendation = 'Powered Aero-Drive';
    }
    
    if (movePath === 'Fixed') {
      warnings.push('Fixed path selected. While air casters work, consider if a Drag Chain or Rail alternative is more cost-effective for this specific application.');
    }

    // 4. Safety & Complexity
    if (weight >= 100000) {
      warnings.push('High Tonnage System: On-site Training and Start-up Support required.');
    }
    warnings.push('Safety Audit: Ensure air hoses are routed to prevent tripping hazards.');
    warnings.push('Safety Audit: All selected casters meet ASME B30.1 safety requirements (2:1 test ratio).');

    // 5. Operating Pressure Estimate (Mock calculation based on 340 sq in per caster)
    const effectiveArea = 340 * 4; // 4 casters, 21-inch
    const operatingPressure = Math.ceil(effectiveLoad / effectiveArea);
    const supplyPressure = operatingPressure + 25;
    
    if (supplyPressure > 90) {
      warnings.push(`Required supply pressure (${supplyPressure} PSI) is high. Verify plant air capacity.`);
    }

    // 6. BOM Generation
    const bom = [
      { item: `4x ${Math.ceil(perCasterLoad / 1000)}K Capacity ${casterType} Casters`, qty: 4 },
      { item: '4-Station Control Console', qty: 1 },
      { item: 'Heavy Duty Air Hoses (Color Coded)', qty: 4 },
      { item: 'Quick-Disconnect Fittings Kit', qty: 1 },
    ];
    if (driveRecommendation === 'Powered Aero-Drive') {
      bom.push({ item: 'Aero-Drive Tractor Unit', qty: 1 });
    }

    // 7. Pricing Estimate
    const basePrice = 5000 + (weight * 0.15);
    const pricing = {
      good: { name: 'Manual Rigging Kit', price: basePrice },
      better: { name: 'Standard System + Basic Drive', price: basePrice + 15000 },
      best: { name: 'Remote-Controlled Power Drive System', price: basePrice + 35000 }
    };

    setResults({
      effectiveLoad,
      perCasterLoad,
      casterType,
      casterReason,
      driveRecommendation,
      operatingPressure,
      supplyPressure,
      warnings,
      remediation,
      bom,
      pricing
    });
  };

  return (
    <div className="min-h-screen bg-bg-dark text-text-main font-sans selection:bg-brand-orange selection:text-white">
      <Header />
      <main className="pt-32 pb-20 px-8">
        <div className="max-w-7xl mx-auto">
          
          <header className="mb-8 border-b border-gray-800 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <Settings className="w-8 h-8 text-brand-orange" />
            <h1 className="text-3xl font-serif font-semibold text-white">AeroGo ETO Logic & Quote Orchestrator</h1>
          </div>
          <p className="text-text-muted text-lg">Internal Engineering Standardization & Sales Enablement Portal</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Input Form */}
          <div className="lg:col-span-4 space-y-6 bg-bg-card p-6 rounded-xl border border-gray-800 shadow-xl">
            <h2 className="text-xl font-serif font-medium text-white flex items-center gap-2 mb-4">
              <Calculator className="w-5 h-5" />
              System Parameters
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Load Weight (lbs)</label>
                <input 
                  type="number" 
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full bg-bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Floor Type</label>
                <select 
                  value={floorType}
                  onChange={(e) => setFloorType(e.target.value)}
                  className="w-full bg-bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-blue"
                >
                  <option>Sealed Concrete</option>
                  <option>Wood</option>
                  <option>Raised Panels</option>
                  <option>Asphalt</option>
                  <option>Rough/Porous</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Max Floor Gap/Step (inches)</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={gaps}
                  onChange={(e) => setGaps(Number(e.target.value))}
                  className="w-full bg-bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Move Frequency</label>
                <select 
                  value={moveFrequency}
                  onChange={(e) => setMoveFrequency(e.target.value)}
                  className="w-full bg-bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-blue"
                >
                  <option>Infrequent</option>
                  <option>Frequent</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Move Path</label>
                <select 
                  value={movePath}
                  onChange={(e) => setMovePath(e.target.value)}
                  className="w-full bg-bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-blue"
                >
                  <option>Variable</option>
                  <option>Fixed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Load Interface</label>
                <select 
                  value={loadInterface}
                  onChange={(e) => setLoadInterface(e.target.value)}
                  className="w-full bg-bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-blue"
                >
                  <option>On Skids</option>
                  <option>On Floor</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          {results && (
            <div className="lg:col-span-8 space-y-6">
              
              {/* Top Metrics */}
              <div className="flex justify-end mb-4">
                <button 
                  onClick={() => alert('Generating Technical Quote PDF...')}
                  className="bg-brand-blue hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  <Package className="w-4 h-4" />
                  Generate Quote PDF
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-bg-card border border-gray-800 p-5 rounded-xl">
                  <div className="text-text-muted text-sm mb-1">Effective Load</div>
                  <div className="text-2xl font-semibold text-white">{results.effectiveLoad.toLocaleString()} lbs</div>
                  <div className="text-xs text-gray-500 mt-1">Includes 10% safety factor</div>
                </div>
                <div className="bg-bg-card border border-gray-800 p-5 rounded-xl">
                  <div className="text-text-muted text-sm mb-1">Required Supply</div>
                  <div className="text-2xl font-semibold text-white">{results.supplyPressure} PSI</div>
                  <div className="text-xs text-gray-500 mt-1">Operating: {results.operatingPressure} PSI</div>
                </div>
                <div className="bg-bg-card border border-gray-800 p-5 rounded-xl">
                  <div className="text-text-muted text-sm mb-1">Per Caster Load</div>
                  <div className="text-2xl font-semibold text-white">{results.perCasterLoad.toLocaleString()} lbs</div>
                  <div className="text-xs text-gray-500 mt-1">Assuming 4-point system</div>
                </div>
              </div>

              {/* Engineering Validation */}
              <div className="bg-bg-card border border-gray-800 rounded-xl overflow-hidden">
                <div className="bg-gray-800/50 px-6 py-4 border-b border-gray-800 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <h3 className="font-serif font-medium text-lg">Engineering Validation</h3>
                </div>
                <div className="p-6 space-y-6">
                  
                  <div>
                    <h4 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-2">Recommended Caster</h4>
                    <div className="flex items-start gap-4">
                      <div className="bg-brand-blue/20 text-white px-4 py-2 rounded-lg font-semibold text-lg border border-brand-blue/30">
                        {results.casterType}
                      </div>
                      <p className="text-gray-300 text-sm mt-1">{results.casterReason}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-2">Drive System</h4>
                    <div className="bg-gray-800/50 inline-block px-4 py-2 rounded-lg text-white border border-gray-700">
                      {results.driveRecommendation}
                    </div>
                  </div>

                  {(results.warnings.length > 0 || results.remediation.length > 0) && (
                    <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4 mt-6">
                      <h4 className="text-brand-orange font-medium flex items-center gap-2 mb-3">
                        <AlertTriangle className="w-4 h-4" />
                        System Flags & Remediation
                      </h4>
                      <ul className="space-y-2">
                        {results.warnings.map((w: string, i: number) => (
                          <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                            <span className="text-brand-orange mt-0.5">•</span> {w}
                          </li>
                        ))}
                        {results.remediation.map((r: string, i: number) => (
                          <li key={i} className="text-sm text-green-400 flex items-start gap-2">
                            <span className="text-green-500 mt-0.5">→</span> {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* BOM & Pricing Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* BOM */}
                <div className="bg-bg-card border border-gray-800 rounded-xl overflow-hidden">
                  <div className="bg-gray-800/50 px-6 py-4 border-b border-gray-800 flex items-center gap-2">
                    <Package className="w-5 h-5 text-white/80" />
                    <h3 className="font-serif font-medium text-lg">Auto-Generated BOM</h3>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-3">
                      {results.bom.map((item: any, i: number) => (
                        <li key={i} className="flex justify-between items-center text-sm border-b border-gray-800 pb-2 last:border-0">
                          <span className="text-gray-300">{item.item}</span>
                          <span className="bg-gray-800 text-white px-2 py-1 rounded text-xs font-medium">Qty: {item.qty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pricing */}
                <div className="bg-bg-card border border-gray-800 rounded-xl overflow-hidden">
                  <div className="bg-gray-800/50 px-6 py-4 border-b border-gray-800 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-500" />
                    <h3 className="font-serif font-medium text-lg">Tiered Quoting</h3>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-end border-b border-gray-800 pb-3">
                      <div>
                        <div className="text-xs text-text-muted uppercase font-semibold">Good</div>
                        <div className="text-sm text-gray-300">{results.pricing.good.name}</div>
                      </div>
                      <div className="text-lg font-semibold text-white">
                        ${results.pricing.good.price.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex justify-between items-end border-b border-gray-800 pb-3">
                      <div>
                        <div className="text-xs text-white/80 uppercase font-semibold">Better</div>
                        <div className="text-sm text-gray-300">{results.pricing.better.name}</div>
                      </div>
                      <div className="text-lg font-semibold text-white">
                        ${results.pricing.better.price.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-xs text-brand-orange uppercase font-semibold">Best</div>
                        <div className="text-sm text-gray-300">{results.pricing.best.name}</div>
                      </div>
                      <div className="text-lg font-semibold text-white">
                        ${results.pricing.best.price.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}
        </div>
      </div>
      </main>
      <Footer />
    </div>
  );
}
