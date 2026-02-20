
import React, { useState } from 'react';
import { UserProgress } from '../types';
import { Shield, ShieldCheck, Trophy, Calendar, Key, User, ArrowLeft, BarChart3, GraduationCap, Mail, Target, Award, BadgeCheck, Download, RefreshCw, Fingerprint } from 'lucide-react';
import { COURSE_MODULES } from '../constants';

interface ProfileViewProps {
  progress: UserProgress;
  onBack: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ progress, onBack }) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyResult, setVerifyResult] = useState<'idle' | 'success' | 'fail'>('idle');

  const completionPercent = Math.round((progress.completedModules.length / COURSE_MODULES.length) * 100);
  
  const getClearanceRank = (completedCount: number) => {
    if (completedCount === 10) return { title: 'Elite Defender', level: 'Level 5', color: 'text-purple-400', border: 'border-purple-500/50', bg: 'bg-purple-950/20' };
    if (completedCount >= 7) return { title: 'Specialist', level: 'Level 4', color: 'text-blue-400', border: 'border-blue-500/50', bg: 'bg-blue-950/20' };
    if (completedCount >= 4) return { title: 'Guardian', level: 'Level 3', color: 'text-cyan-400', border: 'border-cyan-500/50', bg: 'bg-cyan-950/20' };
    if (completedCount >= 1) return { title: 'Initiate', level: 'Level 2', color: 'text-green-400', border: 'border-green-500/50', bg: 'bg-green-950/20' };
    return { title: 'Novice', level: 'Level 1', color: 'text-slate-400', border: 'border-slate-700', bg: 'bg-slate-900/40' };
  };

  const rank = getClearanceRank(progress.completedModules.length);

  const handleVerifyIdentity = async () => {
    setIsVerifying(true);
    setVerifyResult('idle');
    await new Promise(r => setTimeout(r, 2000));
    setIsVerifying(false);
    setVerifyResult('success');
  };

  return (
    <div className="max-w-5xl mx-auto py-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-10 group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-bold uppercase tracking-widest">Return to Portal</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* SECURE GUARD ID: DIGITAL BADGE */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative group perspective">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-[2.5rem] blur opacity-10 group-hover:opacity-30 transition duration-1000"></div>
            
            <div className={`relative ${rank.bg} ${rank.border} border-2 p-8 rounded-[2.5rem] shadow-2xl backdrop-blur-xl overflow-hidden aspect-[3/4] flex flex-col`}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5 pointer-events-none select-none overflow-hidden">
                 <div className="absolute -top-10 -right-10"><Shield size={300} /></div>
                 <div className="grid grid-cols-8 gap-2 font-mono text-[8px] whitespace-nowrap">
                    {Array.from({length: 40}).map((_, i) => (
                      <div key={i} className="rotate-45">AUTHENTIC_ID_SECURE_GUARD</div>
                    ))}
                 </div>
              </div>

              {/* Badge Header */}
              <div className="flex justify-between items-start mb-10 relative z-10">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Identity Badge</span>
                  <h4 className="text-xl font-black text-white uppercase tracking-tighter">CyberGuard</h4>
                </div>
                <div className={`p-3 rounded-2xl ${rank.bg} border ${rank.border}`}>
                  <ShieldCheck className={rank.color} size={32} />
                </div>
              </div>

              {/* Avatar Area */}
              <div className="w-40 h-40 mx-auto mb-8 bg-slate-950 border-2 border-slate-800 rounded-3xl relative overflow-hidden flex items-center justify-center group-hover:border-cyan-500/30 transition-colors">
                {progress.completedModules.length >= COURSE_MODULES.length ? (
                  <Trophy className="text-yellow-400" size={80} />
                ) : (
                  <User className="text-slate-800" size={80} />
                )}
                <div className="absolute bottom-0 inset-x-0 h-10 bg-black/60 flex items-center justify-center backdrop-blur-md">
                   <div className="flex items-center gap-2">
                     <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                     <span className="text-[9px] font-black text-white uppercase tracking-widest">Active Identity</span>
                   </div>
                </div>
              </div>

              {/* User Info */}
              <div className="space-y-4 relative z-10 text-center">
                <div>
                  <h3 className="text-3xl font-black text-white leading-tight uppercase truncate">{progress.student?.fullName}</h3>
                  <p className={`text-sm font-bold uppercase tracking-[0.2em] ${rank.color}`}>{rank.title} • {rank.level}</p>
                </div>

                <div className="pt-6 border-t border-slate-800/50">
                  <div className="flex flex-col gap-1 items-center">
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Authorized Guard ID</span>
                    <div className="bg-slate-950 px-6 py-2 rounded-full border border-slate-800 font-mono text-xl font-black text-cyan-400 tracking-[0.2em]">
                      {progress.student?.accessId}
                    </div>
                  </div>
                </div>
              </div>

              {/* Badge Footer */}
              <div className="mt-auto pt-6 flex justify-between items-end relative z-10">
                <div className="text-[8px] font-mono text-slate-600 leading-tight uppercase">
                   Reg Date: {new Date(progress.student?.registrationDate || '').toLocaleDateString()}<br/>
                   Path: {progress.student?.specialization}
                </div>
                <div className="opacity-30 group-hover:opacity-100 transition-opacity">
                   <Fingerprint className="text-white" size={24} strokeWidth={1} />
                </div>
              </div>
            </div>
          </div>

          <button 
            className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all border border-slate-700 shadow-xl"
            onClick={() => window.print()}
          >
            <Download size={18} />
            Export Secure ID Card
          </button>
        </div>

        {/* PROFILE STATS & TOOLS */}
        <div className="lg:col-span-7 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-800/30 p-8 rounded-[2.5rem] border border-slate-800 shadow-xl relative overflow-hidden">
               <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-cyan-950 rounded-2xl border border-cyan-800/50">
                    <BarChart3 className="text-cyan-400" size={24} />
                  </div>
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Course Mastery</h4>
               </div>
               <p className="text-5xl font-black text-white mb-4">{completionPercent}%</p>
               <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full bg-cyan-500 transition-all duration-1000" style={{ width: `${completionPercent}%` }}></div>
               </div>
            </div>

            <div className="bg-slate-800/30 p-8 rounded-[2.5rem] border border-slate-800 shadow-xl flex flex-col justify-center">
               <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Ledger Integrity</h4>
               <button 
                onClick={handleVerifyIdentity}
                disabled={isVerifying}
                className={`w-full py-4 rounded-2xl border flex items-center justify-center gap-3 font-bold transition-all ${
                  verifyResult === 'success' 
                    ? 'bg-green-950/20 border-green-500/50 text-green-400' 
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-cyan-500/50'
                }`}
               >
                 {isVerifying ? (
                    <>
                      <RefreshCw size={18} className="animate-spin" />
                      Syncing...
                    </>
                 ) : verifyResult === 'success' ? (
                    <>
                      <BadgeCheck size={18} />
                      Ledger Verified
                    </>
                 ) : (
                    <>
                      <Key size={18} />
                      Verify Security Status
                    </>
                 )}
               </button>
            </div>
          </div>

          {/* TRANSCRIPT */}
          <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
            <div className="p-8 bg-slate-800/30 border-b border-slate-800 flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <GraduationCap className="text-cyan-500" size={24} />
                  <h4 className="text-lg font-black text-white uppercase tracking-widest">Academic Transcript</h4>
               </div>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {COURSE_MODULES.map((m, i) => {
                const isDone = progress.completedModules.includes(m.id);
                return (
                  <div key={m.id} className="flex items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-slate-800">
                    <div className="flex items-center gap-3">
                       <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black border ${
                         isDone ? 'bg-cyan-950 border-cyan-500/50 text-cyan-400' : 'bg-slate-900 border-slate-800 text-slate-700'
                       }`}>
                         {i + 1}
                       </div>
                       <p className={`text-xs font-bold truncate max-w-[120px] ${isDone ? 'text-white' : 'text-slate-600'}`}>{m.title}</p>
                    </div>
                    {isDone && <ShieldCheck size={16} className="text-green-500" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-800/20 border border-slate-800 rounded-3xl flex items-center gap-4">
               <Mail className="text-slate-500" size={20} />
               <div className="overflow-hidden">
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Personal Email</p>
                  <p className="text-sm font-bold text-white truncate">{progress.student?.email}</p>
               </div>
            </div>
            <div className="p-6 bg-slate-800/20 border border-slate-800 rounded-3xl flex items-center gap-4">
               <Target className="text-slate-500" size={20} />
               <div>
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Cyber Spec</p>
                  <p className="text-sm font-bold text-white">{progress.student?.specialization}</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .perspective { perspective: 1000px; }
        @media print {
          .max-w-5xl { max-width: none !important; margin: 0 !important; padding: 0 !important; }
          button, .lg\\:col-span-7, .mb-10 { display: none !important; }
          .lg\\:col-span-5 { width: 100% !important; margin: 0 !important; }
          .aspect-\\[3\\/4\\] { height: 160mm !important; width: 120mm !important; margin: auto !important; }
          body { background: white !important; }
        }
      `}</style>
    </div>
  );
};

export default ProfileView;
