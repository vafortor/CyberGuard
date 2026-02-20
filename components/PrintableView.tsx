
import React, { useState } from 'react';
import { COURSE_MODULES, AUTHOR_INFO, GLOSSARY, REFERENCES, PRACTICE_QUESTIONS } from '../constants';
import { ArrowLeft, Shield, Download, ClipboardList, ShieldCheck, CheckCircle2, FileText, Loader2 } from 'lucide-react';
import { jsPDF } from 'jspdf';

interface PrintableViewProps {
  onBack: () => void;
}

const PrintableView: React.FC<PrintableViewProps> = ({ onBack }) => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    setIsExporting(true);
    await new Promise(r => setTimeout(r, 1000)); // UI Feedback

    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 20;
      let y = 30;

      // 1. Cover Page - Redesigned for a clean academic look
      doc.setFillColor(255, 255, 255);
      doc.rect(0, 0, pageWidth, pageHeight, 'F');
      
      // Professional Decorative Border
      doc.setDrawColor(15, 23, 42); // slate-900
      doc.setLineWidth(1.5);
      doc.rect(8, 8, pageWidth - 16, pageHeight - 16);
      doc.setLineWidth(0.5);
      doc.rect(11, 11, pageWidth - 22, pageHeight - 22);

      // Top Badge/Header
      doc.setFillColor(15, 23, 42);
      doc.rect(pageWidth - 65, 20, 45, 12, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text('ACADEMIC CURRICULUM', pageWidth - 42.5, 27.5, { align: 'center' });

      // Title Section
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(32);
      const title = 'Foundations of Information Systems Management & Cybersecurity';
      const splitTitle = doc.splitTextToSize(title.toUpperCase(), pageWidth - 60);
      doc.text(splitTitle, pageWidth / 2, 80, { align: 'center' });
      
      doc.setFont('times', 'italic');
      doc.setFontSize(22);
      doc.setTextColor(71, 85, 105);
      doc.text('A Student Guide to the Digital World', pageWidth / 2, 115, { align: 'center' });
      
      // Decorative Shield Graphic (Simple geometry)
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.5);
      doc.circle(pageWidth / 2, 150, 20, 'S');
      doc.setTextColor(203, 213, 225);
      doc.setFontSize(30);
      doc.text('S', pageWidth / 2, 153, { align: 'center' });

      // Bottom info
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.text(AUTHOR_INFO.name, pageWidth / 2, 210, { align: 'center' });
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(12);
      doc.text('Primary Instructional Resource', pageWidth / 2, 218, { align: 'center' });
      
      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(1);
      doc.line(pageWidth / 2 - 20, 225, pageWidth / 2 + 20, 225);

      doc.setFontSize(10);
      doc.setTextColor(148, 163, 184);
      doc.text('Edition: 2025.01 | Verified Training Material', pageWidth / 2, 235, { align: 'center' });

      // 2. Table of Contents
      doc.addPage();
      doc.setTextColor(15, 23, 42);
      y = 30;

      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('Table of Contents', margin, y);
      y += 15;
      
      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(0.8);
      doc.line(margin, y - 5, pageWidth - margin, y - 5);
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      COURSE_MODULES.forEach((m, i) => {
        doc.text(`Chapter ${i + 1}: ${m.title}`, margin, y);
        doc.text(`Unit ${i + 1}`, pageWidth - margin, y, { align: 'right' });
        y += 10;
      });
      
      doc.setFont('helvetica', 'bold');
      doc.text(`Appendix A: Comprehensive Glossary`, margin, y);
      y += 10;
      doc.text(`Appendix B: Academic References`, margin, y);

      // 3. Chapters
      COURSE_MODULES.forEach((m, i) => {
        doc.addPage();
        y = 30;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(14);
        doc.setTextColor(100, 116, 139);
        doc.text(`UNIT ${i + 1} • CHAPTER ${i + 1}`, margin, y);
        
        y += 12;
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(28);
        const chapterTitle = doc.splitTextToSize(m.title, pageWidth - (margin * 2));
        doc.text(chapterTitle, margin, y);
        y += (chapterTitle.length * 10) + 10;

        // Overview Section
        doc.setFillColor(248, 250, 252);
        const overviewLines = doc.splitTextToSize(m.overview, pageWidth - (margin * 2) - 10);
        const boxHeight = (overviewLines.length * 6) + 15;
        doc.rect(margin, y, pageWidth - (margin * 2), boxHeight, 'F');
        doc.setFont('times', 'italic');
        doc.setFontSize(12);
        doc.text(overviewLines, margin + 5, y + 10);
        y += boxHeight + 15;

        // Content Sections
        m.content.forEach(section => {
          if (y > pageHeight - 50) {
             doc.addPage();
             y = 30;
          }
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(16);
          doc.text(section.title, margin, y);
          y += 10;
          doc.setFont('times', 'normal');
          doc.setFontSize(12);
          const body = doc.splitTextToSize(section.body, pageWidth - (margin * 2));
          doc.text(body, margin, y);
          y += (body.length * 6) + 15;
        });

        // Activity Box
        if (y > pageHeight - 70) {
          doc.addPage();
          y = 30;
        }
        
        doc.setDrawColor(15, 23, 42);
        doc.setLineWidth(0.5);
        doc.rect(margin, y, pageWidth - (margin * 2), 40);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.text('FIELD ASSIGNMENT:', margin + 5, y + 10);
        doc.setFont('times', 'normal');
        const activity = doc.splitTextToSize(m.activity, pageWidth - (margin * 2) - 10);
        doc.text(activity, margin + 5, y + 20);
      });

      // 4. Glossary & References
      doc.addPage();
      y = 30;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(24);
      doc.text('Appendix A: Glossary', margin, y);
      y += 15;
      doc.setFontSize(11);
      GLOSSARY.forEach(g => {
        if (y > pageHeight - 30) { doc.addPage(); y = 30; }
        doc.setFont('helvetica', 'bold');
        doc.text(g.term + ":", margin, y);
        doc.setFont('helvetica', 'normal');
        const def = doc.splitTextToSize(g.definition, pageWidth - 80);
        doc.text(def, margin + 50, y);
        y += Math.max(8, def.length * 5) + 2;
      });

      doc.save('Foundations_of_IS_Cybersecurity_Guide.pdf');
    } catch (error) {
      console.error("PDF Export failed:", error);
      alert("There was an error generating the PDF guide.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 print:p-0">
      <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center print:hidden">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Portal
        </button>
        <div className="flex gap-3">
          <button 
            onClick={handleExportPDF}
            disabled={isExporting}
            className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 border border-slate-700 shadow-xl transition-all"
          >
            {isExporting ? <Loader2 size={18} className="animate-spin" /> : <FileText size={18} />}
            {isExporting ? 'Generating PDF...' : 'Download PDF Guide'}
          </button>
          <button 
            onClick={() => window.print()}
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-xl shadow-cyan-900/20 transition-all"
          >
            <Download size={18} />
            Print Full Document
          </button>
        </div>
      </div>

      <div className="bg-white text-black p-12 shadow-2xl print:shadow-none print:p-0 min-h-screen printable-content overflow-hidden">
        
        {/* Cover Page (Updated to match clean academic aesthetic) */}
        <div className="text-center py-40 border-y-8 border-slate-900 mb-20 page-break-after relative">
          <div className="absolute top-4 right-4 bg-slate-900 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest print:hidden">
            Curriculum Resource
          </div>
          <div className="flex justify-center mb-10">
            <div className="p-6 border-4 border-slate-900 rounded-full">
              <Shield size={80} className="text-slate-900" strokeWidth={1} />
            </div>
          </div>
          <h1 className="text-6xl font-black mb-6 uppercase tracking-tighter leading-[0.9] text-slate-900">
            Foundations of Information Systems <br/> 
            <span className="text-slate-500">& Cybersecurity</span>
          </h1>
          <p className="text-2xl font-serif italic text-slate-500 mb-20 max-w-2xl mx-auto">
            A Comprehensive Student Guide to Managing and Protecting the Digital Enterprise
          </p>
          
          <div className="space-y-6 text-slate-900 border-t border-slate-200 pt-12 max-w-sm mx-auto">
            <p className="text-xl font-bold uppercase tracking-widest">{AUTHOR_INFO.name}</p>
            <div className="w-12 h-1 bg-slate-900 mx-auto"></div>
            <p className="text-sm font-medium text-slate-400">Published: 2025 Special Edition</p>
          </div>
        </div>

        {/* Dedication and About Author */}
        <div className="mb-20 page-break-after">
          <h2 className="text-3xl font-bold border-b-4 border-slate-900 pb-2 mb-6 uppercase text-slate-900">About the Author</h2>
          <div className="mb-10 p-10 bg-slate-50 border-l-8 border-slate-900 italic font-serif text-slate-800 text-xl leading-relaxed">
            "{AUTHOR_INFO.dedication}"
          </div>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-3/4">
               <p className="text-lg leading-loose mb-6 text-slate-800"><strong>Profile:</strong> {AUTHOR_INFO.bio}</p>
            </div>
            <div className="w-full md:w-1/4 p-6 border-2 border-slate-100 bg-slate-50 rounded-2xl text-center print:hidden">
               <ShieldCheck size={48} className="mx-auto text-cyan-700 mb-2" />
               <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Subject Matter Expert</p>
            </div>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="mb-20 page-break-after">
          <h2 className="text-3xl font-bold border-b-4 border-slate-900 pb-2 mb-8 uppercase text-slate-900">Curriculum Overview</h2>
          <ul className="space-y-6 text-slate-900">
            {COURSE_MODULES.map((m, i) => (
              <li key={m.id} className="flex justify-between items-baseline border-b border-dotted border-slate-200">
                <span className="font-bold text-xl">Chapter {i + 1}: {m.title}</span>
                <span className="text-slate-400 font-serif">Module {i + 1}</span>
              </li>
            ))}
            <li className="flex justify-between items-baseline border-b border-dotted border-slate-200">
              <span className="font-bold text-xl">Appendix A: Comprehensive Glossary</span>
              <span className="text-slate-400 font-serif">Ref. A</span>
            </li>
            <li className="flex justify-between items-baseline border-b border-dotted border-slate-200">
              <span className="font-bold text-xl">Appendix B: Academic References</span>
              <span className="text-slate-400 font-serif">Ref. B</span>
            </li>
          </ul>
        </div>

        {/* Module Content */}
        {COURSE_MODULES.map((m, i) => (
          <div key={m.id} className="mb-20 page-break-after">
            <div className="flex justify-between items-end border-b-4 border-slate-900 mb-8">
              <h2 className="text-4xl font-black uppercase text-slate-900 leading-tight">
                {i + 1}. {m.title}
              </h2>
              <span className="text-xs font-black text-slate-300 mb-2 uppercase tracking-[0.3em]">Unit {i + 1}</span>
            </div>
            
            <div className="mb-12 bg-slate-50 p-10 border-l-8 border-slate-900">
              <h3 className="font-bold text-lg mb-4 uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <ClipboardList size={20} />
                Course Objectives
              </h3>
              <ul className="list-disc ml-6 space-y-3 text-slate-800 text-lg">
                {m.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="pl-2">{obj}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-16">
              <div className="bg-slate-50 p-10 rounded border border-slate-200">
                 <h4 className="font-black text-xs uppercase text-slate-400 mb-4 tracking-widest">Introduction</h4>
                 <p className="text-2xl leading-relaxed text-slate-900 font-medium italic serif font-serif">
                   {m.overview}
                 </p>
              </div>

              {m.content.map((c, idx) => (
                <div key={idx} className="mb-12">
                  <h4 className="text-3xl font-bold mb-6 flex items-center gap-4 text-slate-900">
                    <span className="w-2 h-10 bg-slate-900 inline-block"></span>
                    {c.title}
                  </h4>
                  <div className="text-xl leading-relaxed whitespace-pre-wrap text-slate-700 font-serif">
                    {c.body}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 space-y-12">
               <div className="p-12 bg-slate-50 border-4 border-slate-900">
                  <h4 className="font-black text-2xl mb-8 uppercase flex items-center gap-4 text-slate-900">
                    <ClipboardList size={32} />
                    Field Assignment
                  </h4>
                  <div className="text-2xl font-serif leading-loose text-slate-800">
                    <strong>Assignment Task:</strong> {m.activity}
                  </div>
               </div>

               <div className="p-12 bg-white rounded border-2 border-slate-200">
                  <h4 className="font-bold text-xl mb-10 uppercase text-slate-400 border-b border-slate-100 pb-4">Knowledge Evaluation</h4>
                  <ul className="space-y-16 text-slate-900">
                     {m.quiz.map((q, qIdx) => (
                       <li key={qIdx}>
                          <p className="font-bold text-xl mb-6">{qIdx + 1}. {q.question}</p>
                          <div className="h-20 border-b-2 border-slate-50 mt-4"></div>
                       </li>
                     ))}
                  </ul>
               </div>
            </div>
          </div>
        ))}

        {/* Practice Review Section */}
        <div className="mb-20 page-break-after">
          <h2 className="text-4xl font-black border-b-8 border-slate-900 pb-4 mb-12 uppercase text-slate-900">Practice Review Pool</h2>
          <div className="space-y-12 text-slate-900">
            {PRACTICE_QUESTIONS.map((pq, idx) => (
              <div key={idx} className="border-b-2 border-slate-50 pb-10">
                <p className="font-bold text-2xl mb-4">{idx + 1}. {pq.question}</p>
                <div className="p-6 bg-slate-50 border-l-8 border-slate-400 font-serif italic text-xl text-slate-600">
                  {pq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Glossary */}
        <div className="mb-20 page-break-after">
          <h2 className="text-4xl font-black border-b-8 border-slate-900 pb-4 mb-12 uppercase text-slate-900">Glossary of Terms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10 text-slate-900">
            {GLOSSARY.map((g, idx) => (
              <div key={idx} className="border-b border-slate-100 pb-6">
                <span className="font-black text-2xl block mb-2 uppercase tracking-tight">{g.term}</span>
                <span className="text-xl leading-relaxed font-serif text-slate-600">{g.definition}</span>
              </div>
            ))}
          </div>
        </div>

        {/* References */}
        <div className="mb-20 page-break-after">
          <h2 className="text-4xl font-black border-b-8 border-slate-900 pb-4 mb-12 uppercase text-slate-900">Academic References</h2>
          <ul className="list-decimal ml-12 space-y-8 text-slate-700 text-xl font-serif">
            {REFERENCES.map((ref, idx) => (
              <li key={idx} className="leading-relaxed pl-6">{ref}</li>
            ))}
          </ul>
        </div>

        {/* Print-Specific Footer */}
        <div className="mt-40 pt-12 border-t-2 border-slate-100 text-center text-slate-300 text-xs uppercase tracking-[0.4em] font-black">
           Foundations of IS & Cybersecurity • &copy; 2025 • Training Resource Manual
        </div>
      </div>

      <style>{`
        @media print {
          @page { 
            margin: 15mm; 
            size: A4 portrait; 
          }
          body { background-color: white !important; -webkit-print-color-adjust: exact; }
          .printable-content { color: black !important; background: white !important; }
          .page-break-after { page-break-after: always; }
          .bg-slate-50, .bg-slate-100 { background-color: #f8fafc !important; }
          h1, h2, h3, h4, h5, p, span, li, div { color: black !important; }
        }
      `}</style>
    </div>
  );
};

export default PrintableView;
