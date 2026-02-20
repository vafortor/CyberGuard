
import React, { useState, useEffect } from 'react';
import { Shield, ShieldCheck, Key, UserPlus, LogIn, Calendar, User, Mail, Target, Loader2, CheckCircle2, Copy, Check, ShieldAlert, ChevronRight, Fingerprint, Lock, Database, Award, Info } from 'lucide-react';
import { StudentInfo, UserProgress } from '../types';

interface EnrollmentViewProps {
  onEnroll: (student: Omit<StudentInfo, 'accessId' | 'registrationDate'>) => Promise<UserProgress>;
  onLogin: (accessId: string) => Promise<boolean>;
  onFinalize: (progress: UserProgress) => void;
}

const EnrollmentView: React.FC<EnrollmentViewProps> = ({ onEnroll, onLogin, onFinalize }) => {
  const [mode, setMode] = useState<'selection' | 'enroll' | 'login' | 'processing' | 'success'>('selection');
  const [formData, setFormData] = useState({ 
    fullName: '', 
    email: '',
    dob: '', 
    specialization: 'Generalist' as StudentInfo['specialization'],
    pledge: false 
  });
  const [accessIdInput, setAccessIdInput] = useState('');
  const [userProfile, setUserProfile] = useState<UserProgress | null>(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [processStatus, setProcessStatus] = useState('Initializing verification...');
  const [processProgress, setProcessProgress] = useState(0);

  useEffect(() => {
    setError('');
  }, [mode]);

  const handleEnrollSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.dob) {
      setError('Identity Verification Failure: All fields are required for secure enrollment.');
      return;
    }
    if (!formData.pledge) {
      setError('Ethical Compliance Alert: You must accept the Academic Integrity & Ethics Pledge.');
      return;
    }
    
    setError('');
    setIsLoading(true);
    setMode('processing');
    
    const steps = [
      { msg: 'Validating personal identity...', progress: 20 },
      { msg: 'Generating cryptographic seeds...', progress: 40 },
      { msg: 'Establishing secure ledger entry...', progress: 60 },
      { msg: 'Assigning specialized clearance...', progress: 85 },
      { msg: 'Finalizing student dossier...', progress: 100 }
    ];

    try {
      const enrollPromise = onEnroll({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        dob: formData.dob,
        specialization: formData.specialization
      });

      for (const step of steps) {
        setProcessStatus(step.msg);
        setProcessProgress(step.progress);
        await new Promise(r => setTimeout(r, 600));
      }

      const result = await enrollPromise;
      
      if (result && result.student?.accessId) {
        setUserProfile(result);
        setMode('success');
      } else {
        throw new Error('System Fault: The unique Guard ID could not be retrieved.');
      }
    } catch (err: any) {
      setError(err.message || 'Identity Sync Failure.');
      setMode('enroll');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = accessIdInput.trim().toUpperCase();
    if (!cleanId) {
      setError('Access ID Required.');
      return;
    }
    
    setError('');
    setIsLoading(true);
    try {
      const success = await onLogin(cleanId);
      if (!success) setError('Authentication Failure: Guard ID not recognized.');
    } catch (err) {
      setError('Communication Fault: Unable to reach verification server.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyId = () => {
    if (userProfile?.student?.accessId) {
      navigator.clipboard.writeText(userProfile.student.accessId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getSpecTheme = (spec: string) => {
    switch(spec) {
      case 'Defensive': return { color: 'text-blue-400', border: 'border-blue-500/50', bg: 'bg-blue-900/20' };
      case 'Offensive': return { color: 'text-red-400', border: 'border-red-500/50', bg: 'bg-red-900/20' };
      case 'Compliance': return { color: 'text-purple-400', border: 'border-purple-500/50', bg: 'bg-purple-900/20' };
      default: return { color: 'text-cyan-400', border: 'border-cyan-500/50', bg: 'bg-cyan-900/20' };
    }
  };

  if (mode === 'selection') {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 animate-in fade-in duration-700">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col justify-center space-y-8">
            <div className="flex items-center gap-4 text-cyan-500">
              <div className="p-3 bg-cyan-950 rounded-2xl border border-cyan-800/50 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
                <Shield size={48} strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="text-4xl font-black tracking-tighter uppercase text-white leading-none">CyberGuard</h1>
                <p className="text-cyan-600 font-mono text-[10px] uppercase tracking-widest mt-1">Authorized Educational Portal</p>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-white leading-tight">Secure Academic Gateway</h2>
              <p className="text-slate-400 text-xl leading-relaxed max-w-md">
                Begin your mastery of Cybersecurity. Create your unique student identity or resume your active training path.
              </p>
            </div>
            <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest border border-slate-800 w-fit px-4 py-2 rounded-full bg-slate-950/50">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              Encryption Status: Verified
            </div>
          </div>
          <div className="space-y-6">
            <button onClick={() => setMode('enroll')} className="w-full p-10 bg-slate-800/40 border border-slate-700 rounded-[2.5rem] hover:bg-slate-800 hover:border-cyan-500/50 transition-all group text-left shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><UserPlus size={120} /></div>
              <div className="w-14 h-14 bg-cyan-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-cyan-900/40"><UserPlus className="text-white" size={28} /></div>
              <h3 className="text-2xl font-bold text-white mb-3">Initialize Enrollment</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Authorized registration for new guardians. Generates a permanent secure Guard ID.</p>
            </button>
            <button onClick={() => setMode('login')} className="w-full p-10 bg-slate-800/40 border border-slate-700 rounded-[2.5rem] hover:bg-slate-800 hover:border-blue-500/50 transition-all group text-left shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><LogIn size={120} /></div>
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-blue-900/40"><LogIn className="text-white" size={28} /></div>
              <h3 className="text-2xl font-bold text-white mb-3">Synchronize Profile</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Access the portal using your existing Guard ID. Progress will be restored immediately.</p>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'enroll') {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-cyan-950/20 via-slate-900 to-slate-900">
        <div className="max-w-xl w-full bg-slate-800/60 border border-slate-700 p-8 md:p-10 rounded-[3rem] shadow-2xl backdrop-blur-3xl animate-in zoom-in-95 duration-500 overflow-y-auto max-h-[90vh]">
          <button disabled={isLoading} onClick={() => setMode('selection')} className="text-slate-500 hover:text-white mb-6 transition-colors text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">← Cancel Enrollment</button>
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white">Identity Authorization</h2>
            <p className="text-slate-400 text-sm mt-1">Complete the dossier below to generate your academic identity.</p>
          </div>
          <form onSubmit={handleEnrollSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Legal Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-500 transition-colors" size={18} />
                  <input type="text" autoFocus disabled={isLoading} value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} placeholder="Full Name" className="w-full bg-slate-900/80 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Personal Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-500 transition-colors" size={18} />
                  <input type="email" disabled={isLoading} value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="email@personal.com" className="w-full bg-slate-900/80 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Date of Birth</label>
                <div className="relative group">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-500 transition-colors" size={18} />
                  <input type="date" disabled={isLoading} value={formData.dob} onChange={e => setFormData({ ...formData, dob: e.target.value })} className="w-full bg-slate-900/80 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all [color-scheme:dark]" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Cyber Specialization</label>
                <div className="relative group">
                  <Target className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-500 transition-colors" size={18} />
                  <select disabled={isLoading} value={formData.specialization} onChange={e => setFormData({ ...formData, specialization: e.target.value as any })} className="w-full bg-slate-900/80 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all appearance-none">
                    <option value="Generalist">Generalist Practitioner</option>
                    <option value="Defensive">Defensive Ops (Blue Team)</option>
                    <option value="Offensive">Offensive Ops (Red Team)</option>
                    <option value="Compliance">Regulatory & Compliance</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-4 bg-slate-950/50 border border-slate-700 rounded-2xl">
              <div className="flex items-start gap-3">
                <input id="pledge" type="checkbox" checked={formData.pledge} onChange={e => setFormData({ ...formData, pledge: e.target.checked })} className="mt-1 w-4 h-4 text-cyan-600 bg-slate-900 border-slate-700 rounded focus:ring-cyan-500 cursor-pointer" />
                <label htmlFor="pledge" className="text-[10px] text-slate-400 leading-relaxed uppercase font-bold tracking-tight cursor-pointer">I pledge to uphold Academic Integrity and use my skills only for ethical purposes.</label>
              </div>
            </div>
            {error && <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-400 text-xs font-medium flex gap-3 animate-in fade-in slide-in-from-top-2"><ShieldAlert size={16} />{error}</div>}
            <button disabled={isLoading} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-5 rounded-2xl shadow-xl shadow-cyan-900/20 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50">Authorize Identity Generation</button>
          </form>
        </div>
      </div>
    );
  }

  if (mode === 'processing') {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-800/40 border border-slate-700 p-12 rounded-[3rem] text-center shadow-2xl backdrop-blur-3xl animate-in fade-in zoom-in duration-500">
           <div className="relative w-32 h-32 mx-auto mb-10">
              <div className="absolute inset-0 bg-cyan-500/20 rounded-full animate-ping opacity-25"></div>
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950 border-4 border-cyan-600 rounded-full shadow-[0_0_30px_rgba(8,145,170,0.4)]"><Fingerprint className="text-cyan-500" size={56} /></div>
           </div>
           <h3 className="text-xl font-black text-white uppercase tracking-[0.2em] mb-2">Processing Enrollment</h3>
           <p className="text-slate-500 font-mono text-[10px] mb-8 uppercase tracking-widest">{processStatus}</p>
           <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800"><div className="h-full bg-cyan-500 transition-all duration-500 ease-out" style={{ width: `${processProgress}%` }}></div></div>
           <div className="mt-10 grid grid-cols-3 gap-4">
              <div className={`p-3 rounded-xl border transition-colors ${processProgress > 25 ? 'bg-cyan-950 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-slate-800 text-slate-700'}`}><Lock size={16} className="mx-auto mb-2" /><span className="text-[8px] font-bold uppercase">Auth</span></div>
              <div className={`p-3 rounded-xl border transition-colors ${processProgress > 55 ? 'bg-cyan-950 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-slate-800 text-slate-700'}`}><Database size={16} className="mx-auto mb-2" /><span className="text-[8px] font-bold uppercase">Ledger</span></div>
              <div className={`p-3 rounded-xl border transition-colors ${processProgress > 85 ? 'bg-cyan-950 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-slate-800 text-slate-700'}`}><ShieldCheck size={16} className="mx-auto mb-2" /><span className="text-[8px] font-bold uppercase">Secure</span></div>
           </div>
        </div>
      </div>
    );
  }

  if (mode === 'login') {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-950/20 via-slate-900 to-slate-900">
        <div className="max-w-md w-full bg-slate-800/60 border border-slate-700 p-12 rounded-[3rem] shadow-2xl backdrop-blur-3xl animate-in zoom-in-95 duration-500">
          <button disabled={isLoading} onClick={() => setMode('selection')} className="text-slate-500 hover:text-white mb-8 transition-colors text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">← Back to Portal</button>
          <div className="mb-10"><h2 className="text-3xl font-bold text-white">Identity Synchronization</h2></div>
          <form onSubmit={handleLoginSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Guard ID</label>
              <div className="relative group">
                <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input type="text" autoFocus disabled={isLoading} value={accessIdInput} onChange={e => setAccessIdInput(e.target.value)} placeholder="CG-XXXXXX" className="w-full bg-slate-900/80 border border-slate-700 rounded-2xl py-5 pl-12 pr-4 text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all uppercase text-lg tracking-widest" />
              </div>
            </div>
            {error && <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-400 text-xs font-medium">FAILURE: {error}</div>}
            <button disabled={isLoading} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-5 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-900/20">Authorize Entrance</button>
          </form>
        </div>
      </div>
    );
  }

  if (mode === 'success' && userProfile) {
    const student = userProfile.student;
    const theme = getSpecTheme(student?.specialization || 'Generalist');
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div className="max-w-xl w-full bg-slate-800/80 border border-slate-700 p-10 md:p-12 rounded-[3.5rem] shadow-2xl backdrop-blur-3xl text-center animate-in zoom-in duration-500">
          <div className="w-20 h-20 bg-green-500/20 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-green-500/30"><CheckCircle2 className="text-green-500" size={40} /></div>
          <h2 className="text-3xl font-bold text-white mb-3">Identity Secured</h2>
          <p className="text-slate-400 text-lg mb-8">Welcome, <span className="text-white font-bold">{student?.fullName}</span>. Your specialization is confirmed.</p>
          
          {/* DIGITAL BADGE PREVIEW */}
          <div className={`relative ${theme.bg} ${theme.border} border-2 p-8 rounded-3xl mb-8 overflow-hidden group perspective`}>
             <div className="flex justify-between items-start mb-6 text-left relative z-10">
                <div>
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Authorized Guard</p>
                   <h4 className="text-xl font-black text-white uppercase tracking-tighter">CyberGuard</h4>
                </div>
                <ShieldCheck className={theme.color} size={24} />
             </div>
             <div className="space-y-4 relative z-10">
                <div className="text-left">
                   <h3 className="text-2xl font-black text-white uppercase truncate">{student?.fullName}</h3>
                   <p className={`text-xs font-bold uppercase tracking-widest ${theme.color}`}>{student?.specialization} Specialist</p>
                </div>
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 font-mono text-2xl tracking-widest text-cyan-400 font-black flex items-center justify-center gap-4">
                  {student?.accessId}
                  <button onClick={handleCopyId} className="p-1 hover:bg-slate-800 rounded-lg transition-colors text-slate-500 hover:text-cyan-400">{copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}</button>
                </div>
             </div>
             <Fingerprint size={120} className="absolute -bottom-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity" />
          </div>

          <button 
            onClick={() => onFinalize(userProfile)}
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-5 rounded-2xl shadow-xl shadow-cyan-900/30 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3"
          >
            Launch CyberGuard Portal
            <ChevronRight size={20} />
          </button>
          <p className="mt-8 text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">Authorized Access Only • Dr. Virgil K. Afortor Curriculum</p>
        </div>
      </div>
    );
  }

  return null;
};

export default EnrollmentView;
