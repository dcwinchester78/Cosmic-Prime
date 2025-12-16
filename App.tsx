import React, { useState } from 'react';
import { isPrimeBigInt, getSmallFactor } from './utils/math';
import { getCosmicExplanation } from './services/geminiService';
import { CalculationStatus, PrimeResult } from './types';
import CosmicBackground from './components/CosmicBackground';
import SilverInput from './components/SilverInput';
import SurferButton from './components/SurferButton';

const App: React.FC = () => {
  const [inputVal, setInputVal] = useState<string>('');
  const [status, setStatus] = useState<CalculationStatus>(CalculationStatus.IDLE);
  const [result, setResult] = useState<PrimeResult | null>(null);

  const handleCheck = async () => {
    if (!inputVal) return;

    setStatus(CalculationStatus.CALCULATING);
    setResult(null);

    // Small timeout to allow UI to update to 'Calculating' before heavy blocking math
    setTimeout(async () => {
      try {
        const n = BigInt(inputVal);
        
        // 1. Math Calculation (Local)
        const isPrime = isPrimeBigInt(n);
        let factor = null;
        if (!isPrime) {
          const smallFactor = getSmallFactor(n);
          if (smallFactor) factor = smallFactor;
        }

        setStatus(CalculationStatus.ANALYZING);

        // 2. Gemini Explanation (Async)
        const explanation = await getCosmicExplanation(inputVal, isPrime, factor);

        setResult({
          isPrime,
          number: inputVal,
          factor: factor || undefined,
          explanation
        });
        setStatus(CalculationStatus.COMPLETE);

      } catch (e) {
        console.error(e);
        setStatus(CalculationStatus.ERROR);
      }
    }, 100);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4">
      <CosmicBackground />
      
      <main className="relative z-10 w-full max-w-3xl flex flex-col items-center gap-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-gray-100 to-gray-400 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
            COSMIC PRIME
          </h1>
          <p className="text-cyan-300 tracking-widest text-sm md:text-base uppercase opacity-80">
            Knowledge from the Spaceways
          </p>
        </div>

        {/* Input Section */}
        <div className="w-full flex flex-col items-center gap-4">
          <SilverInput 
            value={inputVal} 
            onChange={setInputVal} 
            disabled={status === CalculationStatus.CALCULATING || status === CalculationStatus.ANALYZING}
          />
          <SurferButton 
            onClick={handleCheck} 
            loading={status === CalculationStatus.CALCULATING || status === CalculationStatus.ANALYZING}
            disabled={!inputVal}
          />
        </div>

        {/* Status Messages */}
        {status === CalculationStatus.ERROR && (
          <div className="p-4 bg-red-900/50 border border-red-500 rounded text-red-200 animate-pulse">
            The Power Cosmic falters. Please enter a valid integer.
          </div>
        )}

        {/* Result Card */}
        {status === CalculationStatus.COMPLETE && result && (
          <div className={`
            w-full mt-8 p-6 md:p-10 rounded-2xl border-2 backdrop-blur-md transition-all duration-700 transform translate-y-0 opacity-100
            ${result.isPrime 
              ? 'bg-cyan-900/20 border-cyan-400 shadow-[0_0_50px_rgba(34,211,238,0.2)]' 
              : 'bg-purple-900/20 border-purple-500 shadow-[0_0_50px_rgba(168,85,247,0.2)]'
            }
          `}>
            <div className="flex flex-col items-center text-center gap-4">
              <h2 className={`text-4xl md:text-5xl font-bold cosmic-font ${result.isPrime ? 'text-cyan-100' : 'text-purple-200'}`}>
                {result.isPrime ? 'PRIME ENTITY' : 'COMPOSITE MATTER'}
              </h2>
              
              <div className="w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent my-2"></div>

              <div className="text-lg md:text-xl text-gray-200 font-light leading-relaxed">
                {result.explanation}
              </div>

              {!result.isPrime && result.factor && (
                <div className="mt-4 px-4 py-2 bg-black/40 rounded border border-white/10 text-sm text-gray-400 font-mono">
                   Detected Fragment: Divisible by {result.factor}
                </div>
              )}
              
              <div className="mt-6 text-xs text-cyan-500/60 uppercase tracking-widest">
                Analyzed by the Sentinel of the Spaceways
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default App;