
import React, { useState } from 'react';
import { GLOSSARY } from '../constants';
import { Search, BookOpen } from 'lucide-react';

const GlossaryView: React.FC = () => {
  const [search, setSearch] = useState('');

  const filtered = GLOSSARY.filter(item => 
    item.term.toLowerCase().includes(search.toLowerCase()) || 
    item.definition.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold mb-2">Glossary of Terms</h2>
        <p className="text-slate-400">Essential terminology for Information Systems and Cybersecurity.</p>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-3.5 text-slate-500" size={20} />
        <input 
          type="text"
          placeholder="Search for a term or concept..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all shadow-xl"
        />
      </div>

      <div className="grid gap-4">
        {filtered.length > 0 ? filtered.map((item, idx) => (
          <div key={idx} className="bg-slate-800/30 p-6 rounded-2xl border border-slate-800 group hover:border-cyan-800/40 transition-all">
            <h3 className="text-xl font-bold text-cyan-400 mb-2 group-hover:text-cyan-300">{item.term}</h3>
            <p className="text-slate-400 leading-relaxed">{item.definition}</p>
          </div>
        )) : (
          <div className="text-center py-20 bg-slate-800/10 rounded-3xl border-2 border-dashed border-slate-800">
            <BookOpen className="mx-auto text-slate-700 mb-4" size={48} />
            <p className="text-slate-500">No matching terms found. Try a different keyword.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GlossaryView;
