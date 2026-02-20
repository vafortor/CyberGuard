
import React, { useState, useRef, useEffect } from 'react';
import { getTutorResponse, speakText } from '../geminiService';
import { Send, X, Bot, User, Loader2, Volume2, ThumbsUp, ThumbsDown } from 'lucide-react';
import { StudentInfo } from '../types';

interface AITutorProps {
  onClose: () => void;
  activeModuleTitle: string;
  student?: StudentInfo | null;
}

interface Message {
  role: 'user' | 'model';
  text: string;
  feedback?: 'up' | 'down' | null;
}

const AITutor: React.FC<AITutorProps> = ({ onClose, activeModuleTitle, student }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: `Hi ${student?.fullName.split(' ')[0] || ''}! I'm CyberBot. I've tuned my modules for your ${student?.specialization || 'Generalist'} path. Ask me anything about "${activeModuleTitle}".`,
      feedback: null 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const history = messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
    const response = await getTutorResponse(userMsg, activeModuleTitle, history, student);
    
    setMessages(prev => [...prev, { role: 'model', text: response, feedback: null }]);
    setIsLoading(false);
  };

  const handleSpeak = async (text: string, idx: number) => {
    setSpeakingIdx(idx);
    await speakText(text);
    setSpeakingIdx(null);
  };

  const handleFeedback = (idx: number, type: 'up' | 'down') => {
    const updatedMessages = [...messages];
    const currentFeedback = updatedMessages[idx].feedback;
    
    // Toggle logic: if clicking the same, set to null, otherwise set to new type
    updatedMessages[idx].feedback = currentFeedback === type ? null : type;
    setMessages(updatedMessages);

    // Save feedback to local data store
    const feedbackLog = JSON.parse(localStorage.getItem('cyberguard_ai_feedback') || '[]');
    feedbackLog.push({
      timestamp: new Date().toISOString(),
      module: activeModuleTitle,
      studentId: student?.accessId,
      text: updatedMessages[idx].text,
      feedback: type,
      toggle: currentFeedback === type ? 'removed' : 'added'
    });
    localStorage.setItem('cyberguard_ai_feedback', JSON.stringify(feedbackLog.slice(-100))); // Keep last 100
  };

  return (
    <div className="fixed bottom-6 right-6 w-96 max-h-[600px] h-[70vh] bg-slate-900 border border-slate-700 shadow-2xl rounded-3xl flex flex-col z-50 overflow-hidden animate-in slide-in-from-right-10">
      {/* Header */}
      <div className="p-4 bg-cyan-950 border-b border-cyan-900/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-600 rounded-full flex items-center justify-center">
            <Bot size={18} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold">CyberBot Tutor</p>
            <p className="text-[10px] text-cyan-400">{student?.specialization || 'Active'} Guidance Mode</p>
          </div>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-cyan-900 rounded-lg text-slate-400 hover:text-white transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Chat Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/50">
        {messages.map((m, i) => (
          <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
              m.role === 'user' 
                ? 'bg-cyan-600 text-white rounded-tr-none' 
                : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'
            }`}>
              {m.text}
            </div>
            {m.role === 'model' && (
              <div className="flex items-center gap-3 mt-1.5 px-1">
                <button 
                  onClick={() => handleSpeak(m.text, i)}
                  className={`flex items-center gap-1 text-[10px] uppercase font-black transition-colors ${
                    speakingIdx === i ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <Volume2 size={12} className={speakingIdx === i ? 'animate-pulse' : ''} />
                  {speakingIdx === i ? 'Speaking' : 'Listen'}
                </button>
                
                <div className="flex items-center gap-2 border-l border-slate-700 pl-3">
                  <button 
                    onClick={() => handleFeedback(i, 'up')}
                    className={`p-1 rounded hover:bg-slate-800 transition-colors ${m.feedback === 'up' ? 'text-green-500' : 'text-slate-600'}`}
                  >
                    <ThumbsUp size={12} />
                  </button>
                  <button 
                    onClick={() => handleFeedback(i, 'down')}
                    className={`p-1 rounded hover:bg-slate-800 transition-colors ${m.feedback === 'down' ? 'text-red-500' : 'text-slate-600'}`}
                  >
                    <ThumbsDown size={12} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-700">
              <Loader2 className="animate-spin text-cyan-500" size={18} />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask CyberBot..."
            className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-cyan-600 transition-colors"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1.5 p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-all disabled:opacity-50"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
