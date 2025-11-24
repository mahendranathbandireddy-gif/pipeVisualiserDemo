import React, { useEffect, useState, useRef } from 'react';
import { Settings, Sparkles, ArrowRight } from 'lucide-react';

interface VisualizerProps {
  input: any;
  output: any;
  active: boolean;
  pipeName: string;
  args?: Record<string, any>;
}

type AnimState = 'idle' | 'in' | 'processing' | 'out' | 'finished';

const Visualizer: React.FC<VisualizerProps> = ({ input, output, pipeName, args }) => {
  const [displayOutput, setDisplayOutput] = useState(output);
  const [animState, setAnimState] = useState<AnimState>('idle');
  const latestOutput = useRef(output);
  
  // Ref to debounce animation on rapid typing
  const timeoutRefs = useRef<NodeJS.Timeout[]>([]);

  // Update ref immediately
  latestOutput.current = output;

  useEffect(() => {
    // Clear existing timers
    timeoutRefs.current.forEach(clearTimeout);
    timeoutRefs.current = [];

    // 1. Start Travel In
    setAnimState('in');

    // 2. Processing State (Hit the pipe)
    const t1 = setTimeout(() => {
      setAnimState('processing');
    }, 600); // Matches travel-in duration

    // 3. Travel Out (Leave the pipe)
    const t2 = setTimeout(() => {
      setAnimState('out');
      // Optional: We could start showing partial result here if we wanted
    }, 1000); // Processing time

    // 4. Finished (Arrive at output)
    const t3 = setTimeout(() => {
      setAnimState('finished');
      setDisplayOutput(latestOutput.current); // Reveal final output
    }, 1600); // Matches travel-out end

    // 5. Back to Idle
    const t4 = setTimeout(() => {
      setAnimState('idle');
    }, 2000);

    timeoutRefs.current = [t1, t2, t3, t4];

    return () => {
      timeoutRefs.current.forEach(clearTimeout);
    };
  }, [input, output, args]); // Re-run when anything changes

  // Helper to render complex data for display
  const renderData = (data: any) => {
    if (data === undefined) return 'undefined';
    if (data === null) return 'null';
    if (typeof data === 'boolean') return data ? 'true' : 'false';
    if (typeof data === 'object') {
      if (Array.isArray(data)) return `[ ${data.join(', ')} ]`;
      return JSON.stringify(data, null, 2); // Pretty print for JSON pipe
    }
    return String(data);
  };

  const isJSON = typeof latestOutput.current === 'object' && latestOutput.current !== null;

  return (
    <div className="relative w-full h-56 bg-slate-900 rounded-xl overflow-hidden border border-slate-700 flex items-center justify-between shadow-2xl group">
      
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-800 -translate-y-1/2" />

      {/* --- Data Particle (The Moving Orb) --- */}
      {animState === 'in' && (
        <div className="absolute w-4 h-4 bg-blue-400 rounded-full shadow-[0_0_15px_rgba(96,165,250,0.8)] z-30 animate-travel-in pointer-events-none"></div>
      )}
      {animState === 'out' && (
        <div className="absolute w-4 h-4 bg-emerald-400 rounded-full shadow-[0_0_15px_rgba(52,211,153,0.8)] z-30 animate-travel-out pointer-events-none"></div>
      )}


      {/* --- INPUT STAGE (Left) --- */}
      <div className="relative flex flex-col items-center z-10 w-1/3 px-6">
        <span className="text-[10px] text-slate-400 uppercase tracking-widest mb-3 font-bold bg-slate-900 px-2 z-10">Original Value</span>
        <div className={`
          relative group-hover:border-slate-500 transition-colors duration-300
          bg-slate-800/80 backdrop-blur border border-slate-700 
          px-4 py-3 rounded-lg w-full h-24 flex items-center justify-center 
          text-slate-200 font-mono text-sm shadow-lg overflow-hidden
          ${animState === 'in' ? 'ring-2 ring-blue-500/30 border-blue-500/50' : ''}
        `}>
          <div className="max-h-full overflow-auto w-full text-center scrollbar-hide">
            {renderData(input)}
          </div>
          {/* Connector Dot */}
          <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-slate-600 rounded-full border-2 border-slate-900"></div>
        </div>
      </div>


      {/* --- TRANSFORM STAGE (Center) --- */}
      <div className="relative flex flex-col items-center justify-center z-20 w-1/3">
         
        {/* Animated Rings around pipe */}
        {animState === 'processing' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <div className="w-24 h-24 border-2 border-indigo-500 rounded-full animate-ping opacity-20"></div>
             <div className="w-20 h-20 border border-indigo-400 rounded-full animate-ping opacity-30 animation-delay-150"></div>
          </div>
        )}

        {/* The Pipe Icon */}
        <div className={`
           relative flex items-center justify-center
           w-20 h-20 rounded-2xl shadow-xl transition-all duration-300
           border-4 border-slate-900
           ${animState === 'processing' ? 'bg-indigo-500 scale-110 rotate-3' : 'bg-slate-700 scale-100'}
        `}>
           <Settings 
              className={`w-10 h-10 text-white transition-all duration-500 ${animState === 'processing' ? 'animate-spin-fast' : ''}`} 
           />
           
           {/* Arguments Badge */}
           {args && Object.keys(args).length > 0 && (
             <div className="absolute -top-3 -right-3 bg-pink-500 text-white text-[10px] px-2 py-1 rounded-full font-bold shadow-sm border border-slate-900">
               {Object.keys(args).length} ARG
             </div>
           )}
        </div>

        <div className="mt-4 flex flex-col items-center">
          <span className={`
            font-bold text-sm tracking-wider uppercase px-3 py-1 rounded-full transition-colors duration-300
            ${animState === 'processing' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25' : 'bg-slate-800 text-slate-500'}
          `}>
            {pipeName}
          </span>
          {args && Object.keys(args).length > 0 && (
            <div className="flex gap-1 mt-2 opacity-50 text-[10px] font-mono text-slate-400">
               {Object.entries(args).map(([k, v]) => (
                 <span key={k}>{v}</span>
               ))}
            </div>
          )}
        </div>
      </div>


      {/* --- OUTPUT STAGE (Right) --- */}
      <div className="relative flex flex-col items-center z-10 w-1/3 px-6">
        <span className="text-[10px] text-emerald-400 uppercase tracking-widest mb-3 font-bold bg-slate-900 px-2 z-10">Transformed Result</span>
        
        <div className={`
          relative transition-all duration-300
          bg-slate-800/80 backdrop-blur border 
          px-4 py-3 rounded-lg w-full h-24 flex items-center justify-center 
          text-emerald-300 font-bold font-mono text-sm shadow-lg overflow-hidden
          ${animState === 'finished' ? 'animate-pop-success border-emerald-500 bg-emerald-950/30' : 'border-slate-700'}
        `}>
          <div className={`max-h-full overflow-auto w-full text-center scrollbar-hide ${isJSON ? 'text-xs text-left' : ''}`}>
             {/* Show Sparkles when finished */}
             {animState === 'finished' && <Sparkles className="absolute top-1 right-1 w-3 h-3 text-emerald-400 animate-pulse" />}
             {renderData(displayOutput)}
          </div>

          {/* Connector Dot */}
          <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-slate-600 rounded-full border-2 border-slate-900"></div>
        </div>
      </div>

    </div>
  );
};

export default Visualizer;
