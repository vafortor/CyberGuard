
import React, { useState } from 'react';
import { PRACTICE_QUESTIONS } from '../constants';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const PracticeReviewView: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold mb-2">Practice Review</h2>
        <p className="text-slate-400">Test your understanding with these foundational questions.</p>
      </div>

      <div className="space-y-4">
        {PRACTICE_QUESTIONS.map((q, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx} 
              className={`bg-slate-800/30 rounded-2xl border transition-all overflow-hidden ${
                isOpen ? 'border-cyan-800/50 bg-cyan-900/5 shadow-lg' : 'border-slate-800'
              }`}
            >
              <button 
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left p-6 flex justify-between items-center group"
              >
                <div className="flex gap-4 items-start pr-4">
                  <span className="font-mono text-cyan-500/50 pt-0.5">{idx + 1}.</span>
                  <p className="font-medium text-slate-200 group-hover:text-white transition-colors">
                    {q.question}
                  </p>
                </div>
                {isOpen ? <ChevronUp className="text-cyan-500 flex-shrink-0" /> : <ChevronDown className="text-slate-500 flex-shrink-0" />}
              </button>
              
              {isOpen && (
                <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-300">
                  <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700 flex gap-4">
                    <HelpCircle className="text-green-500 mt-1 flex-shrink-0" size={20} />
                    <p className="text-slate-400 text-sm leading-relaxed italic">
                      {q.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PracticeReviewView;
