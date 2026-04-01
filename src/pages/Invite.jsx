import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, UserPlus, Copy, CheckCircle2, Share2, Mail, MessageCircle, Send } from 'lucide-react';

export default function Invite() {
  const navigate = useNavigate();
  const [isCopied, setIsCopied] = useState(false);

  // Hardcoded invite link for the prototype
  const inviteLink = "https://mentormosaic.com/join/vks-99x2";

  // SMART ROUTING: Checks who is logged in before going back
  const handleBackToHome = () => {
    const role = localStorage.getItem('userRole');
    navigate(role === 'learner' ? '/learner-home' : '/home');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000); // Reset after 3 seconds
  };

  return (
    <div className="min-h-screen w-screen bg-[#F8FAFC] dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col relative overflow-x-hidden text-slate-900 dark:text-white font-sans">
      
      {/* --- Premium Background Orbs (Fuchsia & Indigo for networking vibe) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity }} style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)' }} className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw]" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} style={{ background: 'radial-gradient(circle, rgba(79,70,229,0.15) 0%, transparent 70%)' }} className="absolute bottom-[10%] -right-[10%] w-[60vw] h-[60vw]" />
      </div>

      {/* --- Header --- */}
      <header className="relative z-20 p-6 md:p-10 flex items-center justify-between max-w-7xl mx-auto w-full">
        <motion.button 
          whileHover={{ x: -5 }} whileTap={{ scale: 0.95 }} 
          onClick={handleBackToHome}
          className="flex items-center text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white transition-colors group px-4 py-2 bg-white/60 dark:bg-white/5 rounded-full backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-sm"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> 
          <span className="font-medium">Back to Dashboard</span>
        </motion.button>
      </header>

      {/* --- Main Content --- */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-20 w-full max-w-7xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="w-full max-w-2xl flex flex-col items-center p-10 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-[40px] shadow-2xl text-center"
        >
          
          {/* Glowing Icon */}
          <div className="p-1.5 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-lg mb-8">
            <div className="text-white p-6 bg-white/30 dark:bg-[#0B0F19]/80 backdrop-blur-sm rounded-full">
              <UserPlus size={48} />
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
            Grow the Mosaic
          </h1>
          <p className="text-lg text-slate-500 dark:text-gray-400 font-medium mb-10 max-w-md">
            Invite friends, colleagues, and peers to join the community. Great minds thrive together.
          </p>

          {/* --- Copy Link Box --- */}
          <div className="w-full relative group mb-10">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-fuchsia-500 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <div className="relative flex items-center bg-white/80 dark:bg-[#151b2b]/80 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-2 shadow-xl">
              <div className="pl-4 pr-2 text-indigo-500 dark:text-indigo-400">
                <Share2 size={24} />
              </div>
              <input 
                type="text" 
                readOnly
                value={inviteLink}
                className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white font-mono text-base md:text-lg py-4 px-2 select-all" 
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopy}
                className={`flex items-center px-6 py-3 rounded-xl font-bold transition-all shadow-md
                  ${isCopied 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-indigo-500 hover:bg-indigo-400 text-white'
                  }`}
              >
                {isCopied ? <CheckCircle2 size={20} className="mr-2" /> : <Copy size={20} className="mr-2" />}
                {isCopied ? 'Copied!' : 'Copy'}
              </motion.button>
            </div>
          </div>

          {/* --- Social Share Buttons --- */}
          <div className="w-full">
            <p className="text-sm font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-6">Or Share Via</p>
            <div className="flex justify-center gap-4">
              <button className="p-4 rounded-2xl bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 transition-colors shadow-sm">
                <MessageCircle size={28} />
              </button>
              <button className="p-4 rounded-2xl bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 hover:text-sky-500 dark:hover:text-sky-400 transition-colors shadow-sm">
                <Send size={28} />
              </button>
              <button className="p-4 rounded-2xl bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-gray-300 hover:text-rose-500 dark:hover:text-rose-400 transition-colors shadow-sm">
                <Mail size={28} />
              </button>
            </div>
          </div>

        </motion.div>
      </main>
    </div>
  );
}