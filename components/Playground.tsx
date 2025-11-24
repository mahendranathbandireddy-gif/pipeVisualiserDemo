import React, { useState, useEffect, useMemo } from 'react';
import { PipeDef } from '../types';
import Visualizer from './Visualizer';
import { RefreshCcw, Copy, Check, PlayCircle } from 'lucide-react';

interface PlaygroundProps {
  pipe: PipeDef;
}

const Playground: React.FC<PlaygroundProps> = ({ pipe }) => {
  // Local state for input. Handle different types.
  const [inputValue, setInputValue] = useState<any>(pipe.defaultInput);
  
  // State for arguments (if any)
  const [args, setArgs] = useState<Record<string, any>>(() => {
    const defaults: Record<string, any> = {};
    pipe.args?.forEach(arg => defaults[arg.name] = arg.defaultValue);
    return defaults;
  });

  const [copied, setCopied] = useState(false);
  const [isAsyncLoading, setIsAsyncLoading] = useState(false);

  // Reset input when pipe changes
  useEffect(() => {
    setInputValue(pipe.defaultInput);
    const defaults: Record<string, any> = {};
    pipe.args?.forEach(arg => defaults[arg.name] = arg.defaultValue);
    setArgs(defaults);
    setIsAsyncLoading(false);
  }, [pipe]);

  // Calculate Output
  const output = useMemo(() => {
    if (pipe.name === 'Async (Simulated)') {
        // Special handling for async demo
        if (isAsyncLoading) return 'Loading...';
        return inputValue;
    }
    try {
      return pipe.transform(inputValue, args);
    } catch (e) {
      return 'Error in transformation';
    }
  }, [inputValue, args, pipe, isAsyncLoading]);

  // Handle Input Changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
     let val: any = e.target.value;
     if (pipe.category === 'number') val = parseFloat(val);
     // For simple text representations
     setInputValue(val);
  };

  const handleArgChange = (name: string, value: any) => {
    setArgs(prev => ({ ...prev, [name]: value }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(pipe.reactSyntax);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const triggerAsync = () => {
    setIsAsyncLoading(true);
    setTimeout(() => setIsAsyncLoading(false), 2000);
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-2">
           {pipe.name} Pipe
        </h2>
        <p className="text-slate-600">{pipe.description}</p>
      </div>

      {/* Visualizer - Now receives args for better animation triggers */}
      <Visualizer 
        input={inputValue} 
        output={output} 
        active={true} 
        pipeName={pipe.name} 
        args={args}
      />

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Input Controls */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
           <div className="absolute top-0 right-0 w-20 h-20 bg-slate-50 rounded-bl-full -z-0"></div>
           <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 relative z-10">Input Configuration</h3>
           
           <div className="space-y-4 relative z-10">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Value</label>
                {/* specialized inputs based on type */}
                {pipe.category === 'array' || typeof pipe.defaultInput === 'object' ? (
                   <div className="bg-slate-50 border border-slate-200 rounded p-3">
                     <div className="text-xs text-slate-500 mb-2">Complex Object/Array Input</div>
                     <textarea
                        className="w-full text-xs font-mono bg-white border border-slate-300 rounded p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                        rows={3}
                        disabled
                        value={JSON.stringify(inputValue)}
                     />
                     <div className="mt-2 text-right">
                       <button onClick={() => setInputValue(pipe.defaultInput)} className="text-xs text-indigo-600 hover:underline font-medium">Reset Data</button>
                     </div>
                   </div>
                ) : (
                  <input 
                    type={pipe.category === 'number' ? 'number' : 'text'}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm"
                    value={inputValue}
                    onChange={handleInputChange}
                  />
                )}
              </div>

              {/* Arguments */}
              {pipe.args && pipe.args.length > 0 && (
                <div className="pt-2 border-t border-slate-100 mt-2">
                    {pipe.args.map(arg => (
                        <div key={arg.name} className="mb-3 last:mb-0">
                        <label className="block text-xs font-bold text-slate-500 mb-1 capitalize flex justify-between">
                            <span>{arg.name}</span>
                            <span className="font-normal text-slate-400">{arg.type}</span>
                        </label>
                        {arg.type === 'select' ? (
                            <select 
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 text-sm"
                            value={args[arg.name]}
                            onChange={(e) => handleArgChange(arg.name, e.target.value)}
                            >
                            {arg.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                            </select>
                        ) : (
                            <input 
                            type={arg.type} 
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500 text-sm"
                            value={args[arg.name]}
                            onChange={(e) => handleArgChange(arg.name, arg.type === 'number' ? Number(e.target.value) : e.target.value)}
                            />
                        )}
                        </div>
                    ))}
                </div>
              )}

              {pipe.name === 'Async (Simulated)' && (
                 <button 
                  onClick={triggerAsync}
                  className="w-full mt-2 flex items-center justify-center space-x-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
                 >
                   <RefreshCcw size={16} className={isAsyncLoading ? 'animate-spin' : ''} />
                   <span>Reload Async Data</span>
                 </button>
              )}
           </div>
        </div>

        {/* Code Comparison */}
        <div className="flex flex-col space-y-4">
            <div className="bg-slate-900 text-slate-300 p-6 rounded-xl shadow-lg relative overflow-hidden group border border-slate-800 flex-1">
            <div className="flex justify-between items-center mb-4 relative z-10">
                <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider">Implementation</h3>
                <button onClick={handleCopy} className="text-slate-400 hover:text-white transition p-1 hover:bg-slate-800 rounded">
                {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                </button>
            </div>

            <div className="space-y-6 font-mono text-sm relative z-10">
                <div>
                <div className="flex items-center gap-2 text-xs text-red-400 mb-1.5 font-semibold">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/cf/Angular_full_color_logo.svg" className="w-3 h-3" alt="Angular" />
                    Angular
                </div>
                <div className="bg-slate-950/50 p-3 rounded border-l-2 border-red-500/50 text-slate-300 shadow-inner">
                    {pipe.angularSyntax}
                </div>
                </div>

                <div>
                <div className="flex items-center gap-2 text-xs text-cyan-400 mb-1.5 font-semibold">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" className="w-3 h-3" alt="React" />
                    React
                </div>
                <div className="bg-slate-950/50 p-3 rounded border-l-2 border-cyan-500/50 text-cyan-300 shadow-inner">
                    {pipe.reactSyntax}
                </div>
                </div>
            </div>
            
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-600 rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
            </div>
            
            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 text-xs text-indigo-800">
                <strong>Tip:</strong> {pipe.category === 'utility' ? 'Utility pipes often require custom helper functions or hooks in React.' : 'Most standard Angular pipes map directly to native JavaScript methods in React.'}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Playground;
