
import React from 'react';
import { Module, UserProgress } from '../types';
import { CheckCircle2, Circle, GraduationCap, Unlock, Trophy, FileText, Search, BookOpen, Award, FileDown, LogOut, User, Shield, UserPlus } from 'lucide-react';

interface SidebarProps {
  modules: Module[];
  activeId: string | null;
  activeView: string;
  onSelectModule: (id: string) => void;
  onSetView: (view: any) => void;
  onLogout: () => void;
  progress: UserProgress;
}

const Sidebar: React.FC<SidebarProps> = ({ modules, activeId, activeView, onSelectModule, onSetView, onLogout, progress }) => {
  const isCertified = progress.completedModules.length >= modules.length;
  const isEnrolled = !!progress.student;

  return (
    <aside className="w-72 bg-slate-950 border-r border-slate-800 flex flex-col hidden lg:flex">
      <div 
        className="p-6 border-b border-slate-800 flex items-center gap-3 cursor-pointer hover:bg-slate-900 transition-colors"
        onClick={() => onSetView('welcome')}
      >
        <div className="p-2 bg-cyan-600 rounded-lg">
          <GraduationCap className="text-white" size={24} />
        </div>
        <span className="font-bold text-xl tracking-tight">Portal Gateway</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <p className="text-xs font-bold text-slate-500 uppercase px-3 mb-2 tracking-tighter">Learning Path</p>
        {modules.map((m) => {
          const isActive = activeId === m.id && activeView === 'module';
          const isCompleted = progress.completedModules.includes(m.id);
          
          return (
            <button
              key={m.id}
              onClick={() => onSelectModule(m.id)}
              className={`w-full text-left p-3 rounded-xl transition-all group flex items-start gap-3 ${
                isActive 
                  ? 'bg-cyan-900/30 text-cyan-400 border border-cyan-800/50' 
                  : 'hover:bg-slate-900 text-slate-400'
              }`}
            >
              <div className="mt-0.5">
                {isCompleted ? (
                  <CheckCircle2 size={18} className="text-green-500" />
                ) : (
                  <Circle size={18} className={isActive ? 'text-cyan-500' : 'text-slate-600'} />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold leading-tight">{m.title}</p>
                <p className="text-[10px] mt-1 opacity-60">Week {m.weeks}</p>
              </div>
            </button>
          );
        })}

        <div className="pt-4 mt-4 border-t border-slate-800">
          <p className="text-xs font-bold text-slate-500 uppercase px-3 mb-2 tracking-tighter">Guide Resources</p>
          
          <button 
            onClick={() => onSetView('glossary')}
            className={`w-full text-left p-3 rounded-xl transition-all flex items-center gap-3 ${
              activeView === 'glossary' ? 'bg-cyan-900/30 text-cyan-400' : 'text-slate-400 hover:bg-slate-900'
            }`}
          >
            <Search size={18} />
            <span className="text-sm font-semibold">Glossary of Terms</span>
          </button>

          <button 
            onClick={() => onSetView('practice')}
            className={`w-full text-left p-3 rounded-xl transition-all flex items-center gap-3 ${
              activeView === 'practice' ? 'bg-cyan-900/30 text-cyan-400' : 'text-slate-400 hover:bg-slate-900'
            }`}
          >
            <FileText size={18} />
            <span className="text-sm font-semibold">Practice Review</span>
          </button>

          <button 
            onClick={() => onSetView('printable')}
            className={`w-full text-left p-3 rounded-xl transition-all flex items-center gap-3 ${
              activeView === 'printable' ? 'bg-cyan-900/30 text-cyan-400' : 'text-slate-400 hover:bg-slate-900'
            }`}
          >
            <FileDown size={18} />
            <span className="text-sm font-semibold">Print Full Guide</span>
          </button>

          {isCertified && (
            <button 
              onClick={() => onSetView('certificate')}
              className={`w-full text-left p-3 rounded-xl transition-all flex items-center gap-3 ${
                activeView === 'certificate' ? 'bg-green-900/30 text-green-400' : 'text-green-500/70 hover:bg-slate-900'
              }`}
            >
              <Award size={18} />
              <span className="text-sm font-semibold">Course Certificate</span>
            </button>
          )}
        </div>
      </div>

      <div className="p-4 bg-slate-900/50 border-t border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">
            {isEnrolled ? 'Active Profile' : 'Portal Access'}
          </span>
          {isEnrolled && (
            <button onClick={onLogout} className="text-slate-500 hover:text-red-400 transition-colors" title="Logout session">
              <LogOut size={14} />
            </button>
          )}
        </div>
        
        {isEnrolled ? (
          <button 
            onClick={() => onSetView('profile')}
            className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all text-left ${
              activeView === 'profile' ? 'bg-cyan-950 border border-cyan-800/50 shadow-inner' : 'hover:bg-slate-900 border border-transparent'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0 group overflow-hidden relative">
              {isCertified ? (
                <Trophy className="text-yellow-400" size={20} />
              ) : (
                <User className="text-slate-500 group-hover:text-cyan-400 transition-colors" size={20} />
              )}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold text-white truncate leading-tight">
                {progress.student?.fullName || 'Anonymous'}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[9px] text-cyan-500 font-black uppercase tracking-tighter">
                  {progress.student?.specialization || 'Initiate'}
                </span>
                <span className="text-[9px] text-slate-600 font-mono">•</span>
                <span className="text-[9px] text-slate-500 font-mono tracking-tighter truncate">
                  {progress.student?.accessId || 'N/A'}
                </span>
              </div>
            </div>
          </button>
        ) : (
          <button 
            onClick={() => onSetView('enrollment')}
            className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all text-left group border border-dashed border-slate-800 hover:border-cyan-500/50 hover:bg-cyan-950/20`}
          >
            <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0">
              <UserPlus className="text-slate-600 group-hover:text-cyan-400 transition-colors" size={20} />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold text-slate-400 group-hover:text-white transition-colors leading-tight">
                Enroll Now
              </p>
              <p className="text-[9px] text-slate-600 font-medium uppercase tracking-tighter">
                Unlock full features
              </p>
            </div>
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
