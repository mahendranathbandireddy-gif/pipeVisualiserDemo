import React, { useState } from 'react';
import { PIPE_EXAMPLES } from './constants';
import { PipeType } from './types';
import Playground from './components/Playground';
import { LayoutGrid, Filter, Github } from 'lucide-react';

const CATEGORIES: PipeType[] = ['string', 'number', 'date', 'array', 'json', 'utility'];

const App: React.FC = () => {
  const [activePipeId, setActivePipeId] = useState<number>(1);
  const [activeCategory, setActiveCategory] = useState<PipeType | 'all'>('all');

  const filteredPipes = activeCategory === 'all' 
    ? PIPE_EXAMPLES 
    : PIPE_EXAMPLES.filter(p => p.category === activeCategory);

  const activePipe = PIPE_EXAMPLES.find(p => p.id === activePipeId) || PIPE_EXAMPLES[0];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-50 text-slate-900 overflow-hidden">
      
      {/* Sidebar / Navigation */}
      <aside className="w-full md:w-80 bg-white border-r border-slate-200 flex flex-col h-full shrink-0 z-20 shadow-xl md:shadow-none">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center space-x-3 text-indigo-600 mb-1">
             <LayoutGrid className="w-6 h-6" />
             <h1 className="text-xl font-bold tracking-tight text-slate-800">Pipe Visualizer</h1>
          </div>
          <p className="text-xs text-slate-500">Angular Concepts in React</p>
        </div>

        {/* Filter Categories */}
        <div className="p-4 border-b border-slate-100 flex gap-2 overflow-x-auto no-scrollbar">
           <button 
             onClick={() => setActiveCategory('all')}
             className={`px-3 py-1 text-xs rounded-full whitespace-nowrap transition-colors ${activeCategory === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
           >
             All
           </button>
           {CATEGORIES.map(cat => (
             <button 
               key={cat}
               onClick={() => setActiveCategory(cat)}
               className={`px-3 py-1 text-xs rounded-full capitalize whitespace-nowrap transition-colors ${activeCategory === cat ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
             >
               {cat}
             </button>
           ))}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {filteredPipes.map(pipe => (
            <button
              key={pipe.id}
              onClick={() => setActivePipeId(pipe.id)}
              className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 border flex items-center justify-between group ${
                activePipeId === pipe.id 
                  ? 'bg-indigo-50 border-indigo-200 shadow-sm' 
                  : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
              }`}
            >
              <div>
                <span className={`block font-medium text-sm ${activePipeId === pipe.id ? 'text-indigo-700' : 'text-slate-700'}`}>
                  {pipe.name}
                </span>
                <span className="text-xs text-slate-400 capitalize">{pipe.category}</span>
              </div>
              {activePipeId === pipe.id && <div className="w-2 h-2 rounded-full bg-indigo-500"></div>}
            </button>
          ))}
          {filteredPipes.length === 0 && (
            <div className="text-center py-10 text-slate-400 text-sm">
              No pipes found in this category.
            </div>
          )}
        </div>
        
        {/* Footer */}
      
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto bg-slate-50/50 p-4 md:p-8 lg:p-12">
        <div className="max-w-4xl mx-auto">
          <Playground pipe={activePipe} />
        </div>
        
        {/* Bottom decorative element */}
        <div className="fixed bottom-0 right-0 w-96 h-96 bg-gradient-to-t from-indigo-100 to-transparent rounded-full blur-3xl -z-10 opacity-50 pointer-events-none translate-x-1/2 translate-y-1/2"></div>
      </main>

    </div>
  );
};

export default App;
