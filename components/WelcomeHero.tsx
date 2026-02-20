
import React from 'react';
import { Rocket, ShieldCheck, Database, Users, Download, Play, ArrowRight, UserCheck } from 'lucide-react';
import { StudentInfo } from '../types';

interface WelcomeHeroProps {
  onStart: () => void;
  onResume?: () => void;
  onDownload: () => void;
  canResume?: boolean;
  lastModuleTitle?: string;
  completionPercentage?: number;
  student?: StudentInfo | null;
}

const WelcomeHero: React.FC<WelcomeHeroProps> = ({ 
  onStart, 
  onResume, 
  onDownload, 
  canResume = false,
  lastModuleTitle,
  completionPercentage = 0,
  student
}) => {
  const getPathDescription = (spec?: string) => {
    switch(spec) {
      case 'Defensive': return "Defensive Operations Specialist";
      case 'Offensive': return "Ethical Hacking & Offensive Ops";
      case 'Compliance': return "Regulatory & Compliance Guardian";
      case 'Generalist': return "Cybersecurity Generalist";
      default: return "Information Systems Student";
    }
  };

  return (
    <div className="h-[80vh] flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-700">
      <div className="relative mb-6">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full blur opacity-25"></div>
        <div className="relative bg-slate-950 rounded-full p-6 border border-slate-800">
          <ShieldCheck className="text-cyan-500" size={64} />
        </div>
        {student && (
          <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-full border-4 border-slate-900 shadow-lg">
            <UserCheck size={16} />
          </div>
        )}
      </div>
      
      <div className="mb-4">
        <p className="text-cyan-500 font-mono text-[10px] uppercase tracking-[0.4em] font-black mb-2">Authenticated Access Granted</p>
        <h2 className="text-5xl md:text-6xl font-black mb-3 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          Welcome, {student?.fullName.split(' ')[0] || 'Guardian'}
        </h2>
        {student && (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-800/50 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            {getPathDescription(student.specialization)}
          </div>
        )}
      </div>

      <p className="text-slate-400 text-xl max-w-2xl mb-10 leading-relaxed">
        Step into the foundations of Information Systems and Cybersecurity. Your path is configured for the <span className="text-white font-bold">{student?.specialization || 'Generalist'}</span> specialization.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full max-w-4xl">
        <div className="p-6 bg-slate-800/40 rounded-2xl border border-slate-800 flex items-center gap-4">
          <Database className="text-blue-500" size={24} />
          <div className="text-left">
            <p className="font-bold">10 Modules</p>
            <p className="text-xs text-slate-500">Core Curriculum</p>
          </div>
        </div>
        <div className="p-6 bg-slate-800/40 rounded-2xl border border-slate-800 flex items-center gap-4">
          <Users className="text-cyan-500" size={24} />
          <div className="text-left">
            <p className="font-bold">Dossier Active</p>
            <p className="text-xs text-slate-500">{student?.accessId || 'Standard Access'}</p>
          </div>
        </div>
        <div className="p-6 bg-slate-800/40 rounded-2xl border border-slate-800 flex items-center gap-4">
          <Rocket className="text-purple-500" size={24} />
          <div className="text-left">
            <p className="font-bold">Career Path</p>
            <p className="text-xs text-slate-500">Industry Aligned</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-5 items-center">
        {canResume && onResume ? (
          <>
            <div className="relative group">
              <div className="absolute -inset-2 bg-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <button 
                onClick={onResume}
                className="relative bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-5 px-10 rounded-2xl flex flex-col items-center justify-center transition-all transform hover:scale-105 shadow-2xl shadow-cyan-900/40 min-w-[300px]"
              >
                <div className="flex items-center gap-3 text-xl">
                  Resume Path
                  <Play size={20} fill="currentColor" />
                </div>
                <div className="w-full h-1 bg-cyan-800 rounded-full mt-3 mb-1 overflow-hidden">
                   <div 
                    className="h-full bg-white transition-all duration-1000 delay-300" 
                    style={{ width: `${completionPercentage}%` }}
                   />
                </div>
                <div className="flex justify-between w-full text-[9px] uppercase tracking-widest font-black opacity-80">
                  <span>Progress: {completionPercentage}%</span>
                  <span className="flex items-center gap-1">
                    Next: {lastModuleTitle}
                    <ArrowRight size={8} />
                  </span>
                </div>
              </button>
            </div>
            <button 
              onClick={onStart}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-5 px-8 rounded-2xl flex items-center gap-3 transition-all border border-slate-700 shadow-xl"
            >
              Restart Path
              <Rocket size={18} />
            </button>
          </>
        ) : (
          <button 
            onClick={onStart}
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-5 px-14 rounded-2xl flex items-center gap-3 transition-all transform hover:scale-105 shadow-2xl shadow-cyan-900/30 text-lg"
          >
            Initialize Course Path
            <Rocket size={20} />
          </button>
        )}
        
        <button 
          onClick={onDownload}
          className="bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white font-bold py-5 px-10 rounded-2xl flex items-center gap-3 transition-all border border-slate-800 shadow-xl"
        >
          Download Guide
          <Download size={20} />
        </button>
      </div>
      
      <p className="mt-10 text-[10px] text-slate-600 uppercase tracking-[0.3em] font-black">
        Academic Resource • Dr. Virgil K. Afortor, PhD • 2025 Edition
      </p>
    </div>
  );
};

export default WelcomeHero;
