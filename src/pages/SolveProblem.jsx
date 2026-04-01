import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Mic, Keyboard, Square, Sparkles, Target, CheckCircle2 } from 'lucide-react';

export default function SolveProblem() {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleRecording = () => {
    if (isRecording) { setIsRecording(false); setHasRecorded(true); } 
    else { setIsRecording(true); setHasRecorded(false); }
  };
  
  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      alert("AI has analyzed your problem! Redirecting to the best mentors...");
      setHasRecorded(false);
      setTextInput('');
      navigate('/match'); // Sends them to the match page to see results!
    }, 3000);
  };

  return (
    <div className="min-h-screen w-screen bg-[#F8FAFC] dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col relative overflow-x-hidden text-slate-900 dark:text-white font-sans">
      
      {/* Daylight Background Orbs for Learner Vibe */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity }} style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.15) 0%, transparent 70%)' }} className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw]" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)' }} className="absolute top-[20%] -right-[10%] w-[60vw] h-[60vw]" />
      </div>

      <header className="relative z-20 p-6 md:p-10 flex items-center justify-between">
        <motion.button 
          whileHover={{ x: -5 }} whileTap={{ scale: 0.95 }} 
          onClick={() => navigate('/learner-home')}
          className="flex items-center text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white transition-colors group px-4 py-2 bg-white/60 dark:bg-white/5 rounded-full backdrop-blur-md border border-slate-200 dark:border-white/10"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> 
          <span className="font-medium">Back to Dashboard</span>
        </motion.button>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-12 w-full max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center px-4 py-1.5 mb-6 rounded-full bg-amber-100 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-600 dark:text-amber-400 font-semibold text-sm uppercase">
            <Target size={16} className="mr-2" /> AI Problem Solver
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">What needs solving today?</h1>
          <p className="text-lg text-slate-500 dark:text-gray-400 max-w-2xl mx-auto font-medium">Don't worry about phrasing. Just speak or type your current challenge, and our AI will connect you with the perfect mentor.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* VOICE SECTION - Amber Theme */}
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }} className="relative flex flex-col items-center justify-between p-8 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[40px] shadow-xl dark:shadow-2xl overflow-hidden group hover:border-amber-400/50 transition-colors min-h-[480px]">
            <div className="absolute top-6 left-8 flex items-center text-amber-500 dark:text-amber-400 font-semibold"><Mic size={20} className="mr-2" /> Voice Input</div>
            
            <div className="flex flex-col items-center justify-center flex-1 w-full mt-8">
              <div className="relative">
                {isRecording && (
                  <>
                    <motion.div animate={{ scale: [1, 1.5], opacity: [0.5, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="absolute inset-0 bg-amber-500 rounded-full" />
                    <motion.div animate={{ scale: [1, 2], opacity: [0.3, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }} className="absolute inset-0 bg-amber-500 rounded-full" />
                  </>
                )}
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={toggleRecording} className={`relative z-10 p-8 rounded-full shadow-lg transition-all ${isRecording ? 'bg-amber-500 text-white' : hasRecorded ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30' : 'bg-white dark:bg-white/10 text-amber-500 dark:text-amber-400 hover:bg-amber-50 border border-slate-200 dark:border-white/10'}`}>
                  {isRecording ? <Square size={48} fill="currentColor" /> : hasRecorded ? <CheckCircle2 size={48} /> : <Mic size={48} />}
                </motion.button>
              </div>

              <div className="mt-10 h-16 flex items-end justify-center gap-1.5 w-full">
                {isRecording ? (
                  [...Array(15)].map((_, i) => (
                    <motion.div key={i} animate={{ height: ["20%", "100%", "30%", "80%", "20%"] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.08 }} className="w-2.5 rounded-t-full bg-gradient-to-t from-amber-500 to-amber-300" />
                  ))
                ) : hasRecorded ? (
                  <div className="flex flex-col items-center justify-center h-full text-emerald-600 dark:text-emerald-400 font-medium">Problem captured successfully!</div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400 dark:text-gray-400 font-medium text-center">Tap the microphone.<br/>Tell us what's on your mind.</div>
                )}
              </div>
            </div>

            <div className="mt-auto w-full flex justify-end">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleGenerate} disabled={!hasRecorded} className={`flex items-center px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg w-full md:w-auto justify-center ${hasRecorded ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white cursor-pointer' : 'bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-gray-600 cursor-not-allowed border border-slate-200 dark:border-white/5'}`}>
                {isGenerating ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}><Sparkles size={24} /></motion.div> : <><Sparkles size={20} className="mr-2" /> Find Solutions</>}
              </motion.button>
            </div>
          </motion.div>

          {/* TEXT SECTION - Sky Blue Theme */}
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }} className="relative flex flex-col justify-between p-8 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[40px] shadow-xl dark:shadow-2xl group hover:border-sky-400/50 transition-colors min-h-[480px]">
            <div className="flex items-center text-sky-500 dark:text-sky-400 font-semibold mb-6"><Keyboard size={20} className="mr-2" /> Text Input</div>
            
            <textarea value={textInput} onChange={(e) => setTextInput(e.target.value)} placeholder="e.g., I'm struggling to understand finite element analysis for my engineering project. I need someone who has real-world manufacturing experience to explain it..." className="flex-1 w-full bg-transparent text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 text-lg md:text-xl font-medium leading-relaxed resize-none focus:outline-none scrollbar-hide" />

            <div className="mt-6 flex justify-end w-full">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleGenerate} disabled={!textInput.trim()} className={`flex items-center px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg w-full md:w-auto justify-center ${textInput.trim() ? 'bg-gradient-to-r from-sky-400 to-blue-500 text-white cursor-pointer' : 'bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-gray-600 cursor-not-allowed border border-slate-200 dark:border-white/5'}`}>
                {isGenerating ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}><Sparkles size={24} /></motion.div> : <><Sparkles size={20} className="mr-2" /> Find Solutions</>}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}