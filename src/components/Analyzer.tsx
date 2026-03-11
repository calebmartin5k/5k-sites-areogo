"use client";
import React, { useState } from 'react';
import { 
  Box, Maximize, AlertTriangle, CheckCircle, 
  ChevronRight, Calculator, Activity, ArrowRight, Cog,
  Factory, ArrowLeft
} from 'lucide-react';

export default function Analyzer() {
  // Step 1: Load Profiler
  const [weight, setWeight] = useState<number>(20000);
  const [length, setLength] = useState<number>(10);
  const [width, setWidth] = useState<number>(10);
  const [loadType, setLoadType] = useState('Machine Tool');
  
  // Step 2: Surface Environment
  const [floorType, setFloorType] = useState('sealed-concrete');
  const [gapSize, setGapSize] = useState<number>(0);
  const [supplyPSI, setSupplyPSI] = useState<number>(90);
  
  // Step 3: Operational Performance
  const [moveFrequency, setMoveFrequency] = useState('infrequent');
  const [distance, setDistance] = useState<number>(50);
  
  const [step, setStep] = useState(1);
  const [showResults, setShowResults] = useState(false);

  // Calculated Results
  const calculateResults = () => {
    // Basic logic based on research.md
    const numCasters = weight > 100000 ? 6 : 4;
    const loadPerCaster = Math.ceil(weight / numCasters);
    
    let casterType = 'Neoprene (N) Series';
    let casterReason = 'Lowest air consumption; ideal for standard factory floors.';
    
    if (floorType === 'raised-panels' || gapSize > 0) {
      casterType = 'Gapmaster (G) Series';
      casterReason = 'Specialized membrane designed to cross floor gaps and steps smoothly.';
    } else if (moveFrequency === 'daily' || moveFrequency === 'multiple') {
      casterType = 'Urethane (U) Series';
      casterReason = 'Superior abrasion resistance for frequent moves.';
    }

    let driveType = 'Manual Rigging Kit';
    if (weight > 40000 || moveFrequency === 'daily' || moveFrequency === 'multiple') {
      driveType = 'Powered Aero-Drive System';
    }

    const warnings = [];
    const remediations = [];

    if (gapSize > 0.38) {
      warnings.push(`Gap of ${gapSize}" exceeds standard Gapmaster limit (0.38").`);
      remediations.push('Aluminum Sheet Overlay required to bridge the gap.');
    }
    if (supplyPSI < 90) {
      warnings.push(`Supply pressure (${supplyPSI} PSI) is below the recommended 90 PSI.`);
      remediations.push('Increase air supply pressure to prevent potential lift insufficiency.');
    }
    if (floorType === 'raised-panels') {
      warnings.push('Raised panel floors have specific point-load capacity limits.');
      remediations.push('Verify that floor tiles can support the distributed load (typically 40 psi max).');
    }
    if (floorType === 'asphalt' || floorType === 'wood') {
      warnings.push(`${floorType} surfaces are typically too porous or uneven for bare air casters.`);
      remediations.push('Sheet metal overlay required over the travel path to prevent air loss.');
    }

    let feasibilityScore = 95;
    if (warnings.length > 0) feasibilityScore -= warnings.length * 15;
    if (feasibilityScore < 40) feasibilityScore = 40; // Floor

    return {
      numCasters,
      loadPerCaster,
      casterType,
      casterReason,
      driveType,
      warnings,
      remediations,
      feasibilityScore
    };
  };

  const results = showResults ? calculateResults() : null;

  return (
    <div className="bg-bg-card border border-white/10 p-6 md:p-10 rounded-lg shadow-2xl relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
      
      {/* Progress Steps */}
      {!showResults && (
        <div className="flex items-center justify-between mb-10 relative z-10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col items-center gap-2 flex-1 relative">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg z-10 transition-colors duration-300 ${
                  step >= i ? 'bg-brand-orange text-white' : 'bg-bg-dark border border-white/20 text-text-muted'
                }`}
              >
                {i}
              </div>
              <span className={`text-xs uppercase tracking-widest text-center ${step >= i ? 'text-brand-orange' : 'text-text-muted'}`}>
                {i === 1 ? 'Load' : i === 2 ? 'Surface' : 'Operation'}
              </span>
              {i < 3 && (
                <div className={`absolute top-5 left-1/2 w-full h-[1px] -z-0 ${step > i ? 'bg-brand-orange' : 'bg-white/10'}`}></div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Form Steps */}
      <div className="relative z-10">
        {!showResults && step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-2xl font-serif text-white mb-6 flex items-center gap-3">
              <Box className="text-brand-orange" /> Load Profiler
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm text-text-muted uppercase tracking-wider mb-2 block">Type of Load</span>
                  <select 
                    value={loadType}
                    onChange={(e) => setLoadType(e.target.value)}
                    className="w-full bg-bg-dark border border-white/20 rounded p-3 text-white focus:outline-none focus:border-brand-orange"
                  >
                    <option value="Machine Tool">Machine Tool (CNC, etc.)</option>
                    <option value="Transformer">Transformer / Power</option>
                    <option value="Aerospace">Aerospace / Spacecraft</option>
                    <option value="Nuclear">Nuclear Component</option>
                    <option value="Other">Other / Custom</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm text-text-muted uppercase tracking-wider mb-2 block">Total Weight (lbs)</span>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="w-full bg-bg-dark border border-white/20 rounded p-3 text-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
                  />
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-sm text-text-muted uppercase tracking-wider mb-2 block">Length (ft)</span>
                    <input 
                      type="number" 
                      value={length}
                      onChange={(e) => setLength(Number(e.target.value))}
                      className="w-full bg-bg-dark border border-white/20 rounded p-3 text-white focus:outline-none focus:border-brand-orange"
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm text-text-muted uppercase tracking-wider mb-2 block">Width (ft)</span>
                    <input 
                      type="number" 
                      value={width}
                      onChange={(e) => setWidth(Number(e.target.value))}
                      className="w-full bg-bg-dark border border-white/20 rounded p-3 text-white focus:outline-none focus:border-brand-orange"
                    />
                  </label>
                </div>
              </div>
              <div className="bg-bg-dark border border-white/10 rounded-lg p-6 flex flex-col items-center justify-center relative min-h-[200px]">
                <span className="text-xs text-text-muted absolute top-4 left-4 uppercase tracking-widest">Footprint Preview</span>
                <div className="border-2 border-brand-blue border-dashed rounded relative flex items-center justify-center bg-brand-blue/10"
                     style={{
                       width: Math.min(200, Math.max(100, width * 10)),
                       height: Math.min(200, Math.max(100, length * 10))
                     }}>
                  <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-brand-orange/80 flex items-center justify-center shadow-[0_0_10px_rgba(243,116,32,0.5)]"></div>
                  <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-brand-orange/80 flex items-center justify-center shadow-[0_0_10px_rgba(243,116,32,0.5)]"></div>
                  <div className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-brand-orange/80 flex items-center justify-center shadow-[0_0_10px_rgba(243,116,32,0.5)]"></div>
                  <div className="absolute -bottom-3 -right-3 w-6 h-6 rounded-full bg-brand-orange/80 flex items-center justify-center shadow-[0_0_10px_rgba(243,116,32,0.5)]"></div>
                  <span className="text-white/60 text-sm font-semibold">{weight.toLocaleString()} lbs</span>
                </div>
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <button 
                onClick={() => setStep(2)}
                className="bg-brand-orange text-white px-6 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-brand-orange transition-colors flex items-center gap-2"
              >
                Next Step <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {!showResults && step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <h3 className="text-2xl font-serif text-white mb-6 flex items-center gap-3">
              <Maximize className="text-brand-orange" /> Surface Environment
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block">
                <span className="text-sm text-text-muted uppercase tracking-wider mb-2 block">Floor Type</span>
                <select 
                  value={floorType}
                  onChange={(e) => setFloorType(e.target.value)}
                  className="w-full bg-bg-dark border border-white/20 rounded p-3 text-white focus:outline-none focus:border-brand-orange"
                >
                  <option value="sealed-concrete">Sealed Concrete (Optimal)</option>
                  <option value="unsealed-concrete">Unsealed / Porous Concrete</option>
                  <option value="raised-panels">Raised Cleanroom Panels</option>
                  <option value="wood">Wood Floor</option>
                  <option value="asphalt">Asphalt</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm text-text-muted uppercase tracking-wider mb-2 block">Max Gap Size (inches)</span>
                <input 
                  type="number" 
                  step="0.1"
                  value={gapSize}
                  onChange={(e) => setGapSize(Number(e.target.value))}
                  className="w-full bg-bg-dark border border-white/20 rounded p-3 text-white focus:outline-none focus:border-brand-orange"
                />
              </label>
              <label className="block">
                <span className="text-sm text-text-muted uppercase tracking-wider mb-2 block">Plant Supply Pressure (PSI)</span>
                <input 
                  type="number" 
                  value={supplyPSI}
                  onChange={(e) => setSupplyPSI(Number(e.target.value))}
                  className="w-full bg-bg-dark border border-white/20 rounded p-3 text-white focus:outline-none focus:border-brand-orange"
                />
              </label>
            </div>
            <div className="mt-8 flex justify-between">
              <button 
                onClick={() => setStep(1)}
                className="border border-white/20 text-white px-6 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-white/5 transition-colors flex items-center gap-2"
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button 
                onClick={() => setStep(3)}
                className="bg-brand-orange text-white px-6 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-brand-orange transition-colors flex items-center gap-2"
              >
                Next Step <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {!showResults && step === 3 && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <h3 className="text-2xl font-serif text-white mb-6 flex items-center gap-3">
              <Cog className="text-brand-orange" /> Operational Performance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block">
                <span className="text-sm text-text-muted uppercase tracking-wider mb-2 block">Move Frequency</span>
                <select 
                  value={moveFrequency}
                  onChange={(e) => setMoveFrequency(e.target.value)}
                  className="w-full bg-bg-dark border border-white/20 rounded p-3 text-white focus:outline-none focus:border-brand-orange"
                >
                  <option value="infrequent">Infrequent (e.g. Yearly Maintenance)</option>
                  <option value="weekly">Weekly</option>
                  <option value="daily">Daily</option>
                  <option value="multiple">Multiple Times Per Shift</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm text-text-muted uppercase tracking-wider mb-2 block">Required Distance (feet)</span>
                <input 
                  type="number" 
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="w-full bg-bg-dark border border-white/20 rounded p-3 text-white focus:outline-none focus:border-brand-orange"
                />
              </label>
            </div>
            <div className="mt-8 flex justify-between">
              <button 
                onClick={() => setStep(2)}
                className="border border-white/20 text-white px-6 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-white/5 transition-colors flex items-center gap-2"
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button 
                onClick={() => setShowResults(true)}
                className="bg-brand-blue text-white px-6 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-brand-blue transition-colors flex items-center gap-2"
              >
                <Calculator size={16} /> Run Analysis
              </button>
            </div>
          </div>
        )}

        {/* Results View */}
        {showResults && results && (
          <div className="animate-in zoom-in-95 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-6 border-b border-white/10 gap-4">
              <div>
                <h3 className="text-3xl font-serif text-white">Technical Feasibility Report</h3>
                <p className="text-text-muted mt-1">Based on your specific load and environment parameters.</p>
              </div>
              <div className="flex items-center gap-4 bg-bg-dark p-4 rounded-lg border border-white/10">
                <Activity className="text-brand-orange" size={32} />
                <div>
                  <div className="text-xs text-text-muted uppercase tracking-widest">Feasibility Score</div>
                  <div className={`text-2xl font-bold ${results.feasibilityScore > 70 ? 'text-green-400' : 'text-yellow-400'}`}>
                    {results.feasibilityScore}/100
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Recommendations */}
              <div className="space-y-6">
                <div className="bg-bg-dark p-6 rounded-lg border border-brand-blue/30">
                  <div className="text-xs text-white/80 uppercase tracking-widest mb-1">Recommended System</div>
                  <div className="text-xl font-semibold text-white mb-2">{results.numCasters}x {results.casterType}</div>
                  <p className="text-sm text-text-muted">{results.casterReason}</p>
                  <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-sm">
                    <span className="text-text-muted">Load per caster:</span>
                    <span className="text-white font-mono">{results.loadPerCaster.toLocaleString()} lbs</span>
                  </div>
                </div>

                <div className="bg-bg-dark p-6 rounded-lg border border-white/10">
                  <div className="text-xs text-text-muted uppercase tracking-widest mb-1">Movement Type</div>
                  <div className="text-xl font-semibold text-white mb-2">{results.driveType}</div>
                  <p className="text-sm text-text-muted">
                    Based on your weight of {weight.toLocaleString()} lbs and {moveFrequency} frequency.
                  </p>
                </div>
              </div>

              {/* Warnings & Remediation */}
              <div className="space-y-4">
                <h4 className="text-sm uppercase tracking-widest text-text-muted mb-4">Environment Flags</h4>
                
                {results.warnings.length === 0 ? (
                  <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-lg flex items-start gap-3">
                    <CheckCircle className="text-green-400 shrink-0 mt-0.5" size={20} />
                    <div>
                      <div className="text-green-400 font-semibold mb-1">Optimal Conditions</div>
                      <p className="text-sm text-green-400/80">Your environment is highly suitable for standard air caster deployment.</p>
                    </div>
                  </div>
                ) : (
                  <>
                    {results.warnings.map((warning, i) => (
                      <div key={i} className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-lg flex items-start gap-3">
                        <AlertTriangle className="text-yellow-400 shrink-0 mt-0.5" size={20} />
                        <div>
                          <div className="text-yellow-400 font-semibold mb-1">Attention Required</div>
                          <p className="text-sm text-yellow-400/80 mb-2">{warning}</p>
                          <div className="bg-bg-dark p-2 rounded text-sm text-white/90 border border-white/5 flex gap-2">
                            <span className="text-brand-orange font-bold">Fix:</span> {results.remediations[i]}
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>

            <div className="flex justify-center gap-6 pt-6 border-t border-white/10">
              <button 
                onClick={() => { setShowResults(false); setStep(1); }}
                className="border border-white/20 text-white px-6 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-white/5 transition-colors"
              >
                Edit Parameters
              </button>
              <button 
                className="bg-brand-orange text-white px-8 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-white hover:text-brand-orange transition-colors"
              >
                Request Official Quote
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
