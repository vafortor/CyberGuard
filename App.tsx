
import React, { useState, useEffect } from 'react';
import { COURSE_MODULES } from './constants';
import { UserProgress, StudentInfo } from './types';
import Sidebar from './components/Sidebar';
import ModuleView from './components/ModuleView';
import AITutor from './components/AITutor';
import WelcomeHero from './components/WelcomeHero';
import GlossaryView from './components/GlossaryView';
import PracticeReviewView from './components/PracticeReviewView';
import CertificateView from './components/CertificateView';
import PrintableView from './components/PrintableView';
import EnrollmentView from './components/EnrollmentView';
import ProfileView from './components/ProfileView';
import { DatabaseService } from './databaseService';
import { ShieldCheck, RefreshCcw, Loader2 } from 'lucide-react';

type ViewMode = 'module' | 'glossary' | 'practice' | 'certificate' | 'welcome' | 'printable' | 'profile' | 'enrollment';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('welcome');
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [isEnrolled, setIsEnrolled] = useState(true); // Default to true to allow immediate access
  const [isSyncing, setIsSyncing] = useState(false);
  const [progress, setProgress] = useState<UserProgress>({
    student: null,
    completedModules: [],
    currentModuleId: 'm1',
    quizScores: {},
  });
  const [showTutor, setShowTutor] = useState(false);

  // Initialize session from the database on mount
  useEffect(() => {
    const initSession = async () => {
      const sessionId = DatabaseService.getCurrentSessionId();
      if (sessionId) {
        setIsSyncing(true);
        try {
          const savedProgress = await DatabaseService.loginUser(sessionId);
          if (savedProgress) {
            setProgress(savedProgress);
            // Auto-navigate to last module if meaningful progress exists
            if (savedProgress.currentModuleId && savedProgress.completedModules.length > 0) {
              setActiveModuleId(savedProgress.currentModuleId);
              setViewMode('module');
            }
          } else {
            DatabaseService.clearSession();
          }
        } catch (error) {
          console.error("Session restoration failure:", error);
          DatabaseService.clearSession();
        } finally {
          setIsSyncing(false);
        }
      }
    };
    initSession();
  }, []);

  // Helper to sync local state changes with the database
  const syncProgress = async (newProgress: UserProgress) => {
    if (newProgress.student?.accessId) {
      setIsSyncing(true);
      try {
        await DatabaseService.updateProgress(newProgress.student.accessId, newProgress);
      } catch (err) {
        console.error("Sync error:", err);
      } finally {
        setIsSyncing(false);
      }
    }
  };

  const handleEnroll = async (studentData: Omit<StudentInfo, 'accessId' | 'registrationDate'>): Promise<UserProgress> => {
    setIsSyncing(true);
    try {
      const newProgress = await DatabaseService.registerUser(studentData);
      setProgress(newProgress);
      return newProgress;
    } finally {
      setIsSyncing(false);
    }
  };

  const handleFinalizeEnrollment = (completedProgress: UserProgress) => {
    if (completedProgress && completedProgress.student?.accessId) {
      DatabaseService.setCurrentSessionId(completedProgress.student.accessId);
      setProgress(completedProgress);
      setViewMode('welcome');
    } else {
      console.error("Attempted to finalize invalid enrollment data.");
    }
  };

  const handleLogin = async (accessId: string): Promise<boolean> => {
    setIsSyncing(true);
    try {
      const savedProgress = await DatabaseService.loginUser(accessId);
      if (savedProgress) {
        setProgress(savedProgress);
        DatabaseService.setCurrentSessionId(accessId);
        
        if (savedProgress.currentModuleId && savedProgress.completedModules.length > 0) {
          setActiveModuleId(savedProgress.currentModuleId);
          setViewMode('module');
        } else {
          setViewMode('welcome');
        }
        return true;
      }
      return false;
    } catch (err) {
      console.error("Login attempt failed:", err);
      return false;
    } finally {
      setIsSyncing(false);
    }
  };

  const handleLogout = () => {
    DatabaseService.clearSession();
    setProgress({
      student: null,
      completedModules: [],
      currentModuleId: 'm1',
      quizScores: {},
    });
    setActiveModuleId(null);
    setViewMode('welcome');
  };

  const handleCompleteModule = (id: string) => {
    if (!progress.completedModules.includes(id)) {
      const newProgress = {
        ...progress,
        completedModules: [...progress.completedModules, id]
      };
      setProgress(newProgress);
      syncProgress(newProgress);
    }
  };

  const handleSelectModule = (id: string) => {
    setActiveModuleId(id);
    setViewMode('module');
    const newProgress = { ...progress, currentModuleId: id };
    setProgress(newProgress);
    syncProgress(newProgress);
  };

  // Content Loader
  if (isSyncing && progress.student === null && viewMode !== 'welcome') {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-cyan-500 mx-auto mb-4" size={48} />
          <p className="text-slate-400 font-mono text-xs uppercase tracking-widest">Synchronizing Dossier...</p>
        </div>
      </div>
    );
  }

  const activeModule = COURSE_MODULES.find(m => m.id === activeModuleId);
  const canResumeTraining = progress.completedModules.length > 0 || (progress.currentModuleId !== 'm1');

  const renderContent = () => {
    const commonWelcomeProps = {
      onStart: () => handleSelectModule('m1'),
      onResume: () => handleSelectModule(progress.currentModuleId || 'm1'),
      onDownload: () => setViewMode('printable'),
      canResume: canResumeTraining,
      lastModuleTitle: COURSE_MODULES.find(m => m.id === progress.currentModuleId)?.title,
      completionPercentage: Math.round((progress.completedModules.length / COURSE_MODULES.length) * 100),
      student: progress.student
    };

    switch (viewMode) {
      case 'welcome':
        return <WelcomeHero {...commonWelcomeProps} />;
      case 'glossary':
        return <GlossaryView />;
      case 'practice':
        return <PracticeReviewView />;
      case 'certificate':
        return <CertificateView progress={progress} />;
      case 'printable':
        return <PrintableView onBack={() => setViewMode('welcome')} />;
      case 'enrollment':
        return (
          <EnrollmentView 
            onEnroll={handleEnroll}
            onLogin={handleLogin}
            onFinalize={handleFinalizeEnrollment}
          />
        );
      case 'profile':
        return progress.student ? (
          <ProfileView progress={progress} onBack={() => setViewMode('welcome')} />
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in slide-in-from-bottom-6">
             <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center mb-6">
                <ShieldCheck className="text-slate-600" size={40} />
             </div>
             <h3 className="text-2xl font-bold mb-4">No Active Profile</h3>
             <p className="text-slate-400 mb-8 max-w-md">Enroll to track your progress permanently, unlock specialized paths, and earn your course certificate.</p>
             <button 
               onClick={() => setViewMode('enrollment')}
               className="bg-cyan-600 hover:bg-cyan-500 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-cyan-900/20 transition-all active:scale-95"
             >
               Start Enrollment Process
             </button>
          </div>
        );
      case 'module':
        return activeModule ? (
          <ModuleView 
            module={activeModule} 
            onComplete={() => handleCompleteModule(activeModuleId!)} 
            isCompleted={progress.completedModules.includes(activeModuleId!)}
            onClaimCertificate={() => setViewMode('certificate')}
            isFinalModule={activeModuleId === 'm10'}
          />
        ) : <WelcomeHero {...commonWelcomeProps} />;
      default:
        return <WelcomeHero {...commonWelcomeProps} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 overflow-hidden print:overflow-visible print:h-auto">
      <div className="print:hidden h-full flex w-full overflow-hidden">
        <Sidebar 
          modules={COURSE_MODULES} 
          activeId={viewMode === 'module' ? activeModuleId : null} 
          activeView={viewMode}
          onSelectModule={handleSelectModule}
          onSetView={(view) => setViewMode(view as ViewMode)}
          onLogout={handleLogout}
          progress={progress}
        />

        <main className="flex-1 overflow-y-auto relative p-6 md:p-10">
          <header className="flex justify-between items-center mb-8">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest">CyberGuard Portal</h2>
                {isSyncing && <RefreshCcw size={12} className="animate-spin text-slate-500" />}
              </div>
              <h1 className="text-3xl font-extrabold text-white">Foundations of IS & Cybersecurity</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:block text-right">
                <p className="text-xs text-slate-400 font-medium">Progress</p>
                <div className="w-32 h-2 bg-slate-800 rounded-full mt-1">
                  <div 
                    className="h-full bg-cyan-500 rounded-full transition-all duration-500"
                    style={{ width: `${(progress.completedModules.length / COURSE_MODULES.length) * 100}%` }}
                  />
                </div>
              </div>
              <button 
                onClick={() => setShowTutor(!showTutor)}
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg shadow-cyan-900/20"
              >
                <ShieldCheck size={18} />
                AI Tutor
              </button>
            </div>
          </header>

          {renderContent()}
        </main>

        {showTutor && (
          <AITutor 
            onClose={() => setShowTutor(false)} 
            activeModuleTitle={viewMode === 'module' ? activeModule?.title || "Course Overview" : "Student Guide"}
            student={progress.student}
          />
        )}
      </div>

      {/* Print Specific Render */}
      <div className="hidden print:block w-full">
        {viewMode === 'printable' ? <PrintableView onBack={() => {}} /> : null}
      </div>
    </div>
  );
};

export default App;
