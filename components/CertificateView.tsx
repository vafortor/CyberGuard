
import React, { useState, useEffect } from 'react';
import { UserProgress } from '../types';
import { Printer, Shield, ShieldCheck, Download, Edit3, History, Trash2, Clock, Calendar } from 'lucide-react';
import { jsPDF } from 'jspdf';

interface CertificateHistoryEntry {
  id: string;
  name: string;
  timestamp: string;
  guardId: string;
}

interface CertificateViewProps {
  progress: UserProgress;
}

const CertificateView: React.FC<CertificateViewProps> = ({ progress }) => {
  const [certName, setCertName] = useState(progress.student?.fullName || '');
  const [isDownloading, setIsDownloading] = useState(false);
  const [history, setHistory] = useState<CertificateHistoryEntry[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('cyberguard_cert_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history to localStorage
  const saveToHistory = (name: string) => {
    const newEntry: CertificateHistoryEntry = {
      id: crypto.randomUUID(),
      name: name || '[Student Name]',
      timestamp: new Date().toISOString(),
      guardId: progress.student?.accessId || 'N/A'
    };
    const updatedHistory = [newEntry, ...history].slice(0, 10); // Keep last 10
    setHistory(updatedHistory);
    localStorage.setItem('cyberguard_cert_history', JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('cyberguard_cert_history');
  };

  const handlePrint = () => {
    // We update history on print too as it's a form of "claiming"
    saveToHistory(certName);
    window.print();
  };

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    
    // Small delay to show feedback
    await new Promise(r => setTimeout(r, 1000));

    try {
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const studentName = certName || '[Student Name]';
      const completionDate = new Date().toLocaleDateString();
      const guardId = progress.student?.accessId || 'N/A';

      // 1. Background
      doc.setFillColor(255, 255, 255);
      doc.rect(0, 0, pageWidth, pageHeight, 'F');
      
      // 2. Decorative Double Border (Matching the CSS print version)
      doc.setDrawColor(15, 23, 42); // slate-900
      doc.setLineWidth(1.5);
      doc.rect(8, 8, pageWidth - 16, pageHeight - 16);
      doc.setLineWidth(0.5);
      doc.rect(11, 11, pageWidth - 22, pageHeight - 22);

      // 3. Main Header
      doc.setTextColor(15, 23, 42); 
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(42);
      doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, 45, { align: 'center' });

      // 4. Subtext
      doc.setTextColor(100, 116, 139); 
      doc.setFont('times', 'italic');
      doc.setFontSize(18);
      doc.text('This Certificate is Proudly Presented to:', pageWidth / 2, 60, { align: 'center' });

      // 5. Student Name
      doc.setTextColor(21, 94, 117); 
      doc.setFont('times', 'bolditalic');
      doc.setFontSize(40);
      doc.text(studentName, pageWidth / 2, 85, { align: 'center' });
      
      // Line under name
      doc.setDrawColor(203, 213, 225); 
      doc.setLineWidth(0.8);
      doc.line(pageWidth / 4, 90, (pageWidth / 4) * 3, 90);

      // 6. Achievement text
      doc.setTextColor(71, 85, 105); 
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(16);
      doc.text('for successfully completing the core curriculum requirements for:', pageWidth / 2, 105, { align: 'center' });

      // 7. Course Title
      doc.setTextColor(15, 23, 42); 
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(24);
      const title = 'Foundations of Information Systems Management & Cybersecurity';
      const splitTitle = doc.splitTextToSize(title, 200);
      doc.text(splitTitle, pageWidth / 2, 120, { align: 'center' });

      doc.setTextColor(100, 116, 139); 
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(14);
      doc.text('A Student Guide to the Digital World', pageWidth / 2, 138, { align: 'center' });

      // 8. ID & Verification
      doc.setFont('courier', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(148, 163, 184);
      doc.text(`Digital Verification Guard ID: ${guardId}`, pageWidth / 2, 150, { align: 'center' });

      // 9. Signatures Area
      doc.setDrawColor(226, 232, 240); 
      doc.setLineWidth(0.5);
      doc.line(40, 175, 110, 175);
      doc.line(pageWidth - 110, 175, pageWidth - 40, 175);

      doc.setTextColor(148, 163, 184); 
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.text('DATE OF ACHIEVEMENT', 75, 182, { align: 'center' });
      doc.text('CURRICULUM AUTHOR', pageWidth - 75, 182, { align: 'center' });

      doc.setTextColor(51, 65, 85); 
      doc.setFont('times', 'italic');
      doc.setFontSize(16);
      doc.text(completionDate, 75, 172, { align: 'center' });
      doc.text('Dr. Virgil K. Afortor, PhD', pageWidth - 75, 172, { align: 'center' });

      // 10. Center Seal (GHIT)
      doc.setDrawColor(21, 94, 117);
      doc.setLineWidth(1);
      doc.circle(pageWidth / 2, 175, 12, 'S');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.setTextColor(15, 23, 42);
      doc.text('GHIT', pageWidth / 2, 176, { align: 'center' });

      // 11. Footer Branding
      doc.setTextColor(148, 163, 184); 
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.text('Powered by Ghit Solutions, USA | https://ghitsolutions.net/ | admin@ghitsolutions.net', pageWidth / 2, pageHeight - 12, { align: 'center' });

      doc.save(`CyberGuard_Certificate_${studentName.replace(/\s+/g, '_')}.pdf`);
      
      // Log to history
      saveToHistory(studentName);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("There was an error generating your certificate. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 animate-in fade-in zoom-in duration-700">
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 print:hidden">
        <div>
          <h2 className="text-3xl font-extrabold text-white">Certification Earned</h2>
          <p className="text-slate-400 mt-1">Personalize your name and download or print your official document.</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <button 
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className={`font-bold px-6 py-3 rounded-xl flex items-center gap-2 border transition-all shadow-xl ${
              isDownloading 
              ? 'bg-slate-700 text-slate-400 border-slate-600 cursor-not-allowed' 
              : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700'
            }`}
          >
            {isDownloading ? (
              <div className="w-5 h-5 border-2 border-slate-400 border-t-white rounded-full animate-spin" />
            ) : (
              <Download size={18} />
            )}
            {isDownloading ? 'Preparing PDF...' : 'Download PDF'}
          </button>
          <button 
            onClick={handlePrint}
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-xl shadow-cyan-900/20 transition-all"
          >
            <Printer size={18} />
            Print Document
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 print:block">
        <div className="lg:col-span-2 space-y-8">
          {/* Name Input Section */}
          <div className="p-6 bg-slate-800/40 rounded-3xl border border-slate-700 print:hidden">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
              Name to appear on Certificate
            </label>
            <div className="relative max-w-md">
              <Edit3 className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500" size={18} />
              <input 
                type="text"
                value={certName}
                onChange={(e) => setCertName(e.target.value)}
                placeholder="Enter your full name..."
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-white font-bold text-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
              />
            </div>
          </div>

          {/* Certificate Design Container */}
          <div className="certificate-wrapper bg-white shadow-2xl overflow-hidden print:shadow-none print:w-full">
            <div className="certificate-container bg-white text-slate-900 p-16 relative border-[15mm] border-slate-50 min-h-[650px] flex flex-col items-center justify-center text-center overflow-hidden print:border-none print:p-0 print:m-0">
              
              {/* Double Border Replication for Web Preview */}
              <div className="absolute inset-[3mm] border-[1.5pt] border-slate-900 pointer-events-none print:hidden"></div>
              <div className="absolute inset-[4.5mm] border-[0.5pt] border-slate-900 pointer-events-none print:hidden"></div>

              {/* Decorative background shield */}
              <div className="absolute top-0 right-0 w-64 h-64 opacity-5 pointer-events-none">
                 <Shield size={256} className="text-slate-900" />
              </div>
              
              {/* Top Icon */}
              <div className="mb-4">
                <ShieldCheck size={64} className="text-cyan-700 mb-2" />
              </div>

              {/* Header */}
              <h1 className="text-5xl font-serif font-black tracking-tight text-slate-800 uppercase mb-4">
                Certificate of Completion
              </h1>
              <p className="text-xl font-medium text-slate-500 italic mb-12">
                This Certificate is Proudly Presented to:
              </p>

              {/* Student Name */}
              <div className="w-full border-b-2 border-slate-200 mb-10 pb-4">
                <span className="text-5xl font-serif font-bold italic text-cyan-800 px-8 break-words max-w-full inline-block">
                   {certName || '[Student Name]'}
                </span>
              </div>

              {/* Course Details */}
              <p className="text-lg text-slate-600 max-w-2xl mb-12 leading-relaxed">
                for successfully completing the core curriculum requirements for:
              </p>

              <h2 className="text-3xl font-serif font-bold text-slate-800 mb-2 px-10">
                Foundations of Information Systems Management & Cybersecurity
              </h2>
              <p className="text-lg text-slate-500 mb-6 italic">A Student Guide to the Digital World</p>
              
              <p className="text-[10px] font-mono text-slate-400 mb-12 uppercase tracking-tighter">Verified Digital Guard ID: {progress.student?.accessId || 'N/A'}</p>

              {/* Signatures & Seal Section */}
              <div className="flex justify-between items-end w-full max-w-4xl mt-12 pt-12 border-t border-slate-100">
                <div className="text-left w-1/3">
                   <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">Date of Achievement</p>
                   <p className="text-xl font-serif italic text-slate-700">{new Date().toLocaleDateString()}</p>
                </div>

                <div className="relative w-1/3 flex justify-center">
                   <div className="p-4 bg-slate-50 rounded-full border-2 border-slate-100 relative">
                      <Shield size={56} className="text-slate-800" />
                      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-black text-[10px] text-slate-800 mt-1">GHIT</span>
                   </div>
                </div>

                <div className="text-right w-1/3">
                   <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">Curriculum Author</p>
                   <div className="mb-2 h-10 flex items-end justify-end">
                      <span className="font-serif italic text-xl text-slate-400 opacity-50">Dr. Virgil K. Afortor</span>
                   </div>
                   <p className="text-lg font-serif italic text-slate-700">Dr. Virgil K. Afortor, PhD</p>
                </div>
              </div>

              {/* Footer Branding */}
              <div className="absolute bottom-6 w-full text-center">
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tight">
                  Powered by <span className="font-bold text-slate-500">Ghit Solutions, USA</span> • <a href="https://ghitsolutions.net/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-600 transition-colors">ghitsolutions.net</a> • admin@ghitsolutions.net
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Download History Sidebar Section */}
        <div className="print:hidden space-y-6">
          <div className="bg-slate-800/40 border border-slate-700 rounded-3xl p-6 h-fit overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-cyan-400">
                <History size={20} />
                <h3 className="font-bold uppercase text-xs tracking-widest">Download History</h3>
              </div>
              {history.length > 0 && (
                <button 
                  onClick={clearHistory}
                  className="text-slate-500 hover:text-red-400 transition-colors"
                  title="Clear history"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>

            {history.length > 0 ? (
              <div className="space-y-4">
                {history.map((entry) => (
                  <div key={entry.id} className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800 flex flex-col gap-2 group hover:border-cyan-900/50 transition-colors">
                    <div className="flex justify-between items-start">
                      <span className="text-white font-bold text-sm truncate max-w-[150px]">{entry.name}</span>
                      <span className="text-[10px] text-cyan-600 font-mono bg-cyan-950 px-2 py-0.5 rounded-full">PDF</span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-500 text-[10px]">
                      <div className="flex items-center gap-1">
                        <Calendar size={10} />
                        {new Date(entry.timestamp).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={10} />
                        {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 opacity-40">
                <Clock className="mx-auto mb-3" size={32} />
                <p className="text-xs italic">No history yet.</p>
              </div>
            )}
          </div>

          <div className="p-6 bg-cyan-900/10 border border-cyan-800/20 rounded-3xl">
            <h4 className="text-cyan-400 font-bold text-sm mb-2 flex items-center gap-2">
              <Shield size={16} />
              Security Note
            </h4>
            <p className="text-[11px] text-cyan-200/50 leading-relaxed">
              Certification records are locally cached. Clearing history does not invalidate your achievement.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          @page {
            size: A4 landscape;
            margin: 0;
          }
          body { 
            background: white !important; 
            margin: 0 !important;
            padding: 0 !important;
          }
          /* Absolute suppression of all UI elements */
          header, sidebar, nav, button, .print\\:hidden, aside, main > header, .mb-10, .p-6, .mb-8 { 
            display: none !important; 
            visibility: hidden !important;
            height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          #root, main, .flex {
            display: block !important;
            width: 100% !important;
            height: auto !important;
            padding: 0 !important;
            margin: 0 !important;
            overflow: visible !important;
          }
          .certificate-wrapper {
            position: fixed;
            top: 0;
            left: 0;
            width: 297mm;
            height: 210mm;
            background: white !important;
            z-index: 9999;
          }
          .certificate-container { 
            box-shadow: none !important; 
            padding: 20mm !important;
            width: 297mm !important;
            height: 210mm !important;
            box-sizing: border-box;
            background: white !important;
            border: 15mm solid #f8fafc !important; /* Matches the slate-50 border from the preview */
            -webkit-print-color-adjust: exact;
          }
          /* Double border matching PDF logic exactly */
          .certificate-container::before {
            content: "";
            position: absolute;
            top: 8mm;
            left: 8mm;
            right: 8mm;
            bottom: 8mm;
            border: 1.5pt solid #0f172a;
            pointer-events: none;
            z-index: 10;
          }
          .certificate-container::after {
            content: "";
            position: absolute;
            top: 11mm;
            left: 11mm;
            right: 11mm;
            bottom: 11mm;
            border: 0.5pt solid #0f172a;
            pointer-events: none;
            z-index: 10;
          }
        }
      `}</style>
    </div>
  );
};

export default CertificateView;
