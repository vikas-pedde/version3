import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle, Globe, Clock, Sparkles } from 'lucide-react';

export default function Contact() {
  const navigate = useNavigate();

  // SMART ROUTING: Checks who is logged in before going back
  const handleBackToHome = () => {
    const role = localStorage.getItem('userRole');
    navigate(role === 'learner' ? '/learner-home' : '/home');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
  };

  return (
    <div className="min-h-screen w-screen bg-[#F8FAFC] dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col relative overflow-x-hidden text-slate-900 dark:text-white font-sans">
      
      {/* --- Universal Background Orbs --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity }} style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)' }} className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw]" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)' }} className="absolute bottom-[10%] -right-[10%] w-[60vw] h-[60vw]" />
      </div>

      {/* --- Header & Navigation --- */}
      <header className="relative z-20 p-6 md:p-10 flex items-center justify-between max-w-7xl mx-auto w-full">
        <motion.button 
          whileHover={{ x: -5 }} whileTap={{ scale: 0.95 }} 
          onClick={handleBackToHome}
          className="flex items-center text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white transition-colors group px-4 py-2 bg-white/60 dark:bg-white/5 rounded-full backdrop-blur-md border border-slate-200 dark:border-white/10"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> 
          <span className="font-medium">Back to Dashboard</span>
        </motion.button>
      </header>

      {/* --- Main Content --- */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-20 w-full max-w-7xl mx-auto">
        
        {/* Title Area */}
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center px-4 py-1.5 mb-6 rounded-full bg-sky-100 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/20 text-sky-600 dark:text-sky-400 font-semibold text-sm uppercase">
            <Sparkles size={16} className="mr-2" /> Get in Touch
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
            Contact Support
          </h1>
          <p className="text-lg text-slate-500 dark:text-gray-400 max-w-2xl mx-auto font-medium">
            We are here to help you connect, share, and learn. Reach out to us through any of the channels below.
          </p>
        </div>

        {/* --- 3-Card Grid Section --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full px-4"
        >
          {/* Card 1: WhatsApp Support */}
          <motion.div variants={itemVariants} whileHover={{ y: -10 }} className="group relative flex flex-col items-center text-center p-8 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-emerald-400/50 dark:hover:border-emerald-500/50 rounded-3xl shadow-xl dark:shadow-2xl transition-all duration-300">
            <div className="p-4 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">WhatsApp Support</h3>
            <p className="text-emerald-600 dark:text-emerald-400 font-bold text-xl mb-2">+91 70657 61703</p>
            <p className="text-slate-500 dark:text-gray-400 font-medium">Chat with our dedicated support team directly.</p>
          </motion.div>

          {/* Card 2: Web Interface */}
          <motion.div variants={itemVariants} whileHover={{ y: -10 }} className="group relative flex flex-col items-center text-center p-8 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-sky-400/50 dark:hover:border-sky-500/50 rounded-3xl shadow-xl dark:shadow-2xl transition-all duration-300">
            <div className="p-4 rounded-full bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 mb-6 group-hover:scale-110 transition-transform">
              <Globe size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Web Interface</h3>
            <button className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold shadow-lg hover:shadow-[0_0_20px_rgba(14,165,233,0.4)] transition-all mb-4 flex items-center justify-center">
              💻 Try Now
            </button>
            <p className="text-slate-500 dark:text-gray-400 font-medium">Access our comprehensive online help center.</p>
          </motion.div>

          {/* Card 3: 24/7 Available */}
          <motion.div variants={itemVariants} whileHover={{ y: -10 }} className="group relative flex flex-col items-center text-center p-8 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-violet-400/50 dark:hover:border-violet-500/50 rounded-3xl shadow-xl dark:shadow-2xl transition-all duration-300">
            <div className="p-4 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 mb-6 group-hover:scale-110 transition-transform">
              <Clock size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">24/7 Available</h3>
            <p className="text-slate-500 dark:text-gray-400 font-medium mt-2">Our AI assistants and global team are always online to ensure you get the help you need, anytime.</p>
          </motion.div>

        </motion.div>
      </main>
    </div>
  );
}