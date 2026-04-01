import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, BookOpen, Shield, Zap, UserCog, ChevronDown, LifeBuoy } from 'lucide-react';

export default function Help() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // SMART ROUTING: Checks who is logged in before going back
  const handleBackToHome = () => {
    const role = localStorage.getItem('userRole');
    navigate(role === 'learner' ? '/learner-home' : '/home');
  };

  const categories = [
    { title: 'Getting Started', icon: <Zap size={28} />, color: 'from-amber-400 to-orange-500', desc: 'Learn the basics of the platform.' },
    { title: 'Account & Profile', icon: <UserCog size={28} />, color: 'from-sky-400 to-blue-500', desc: 'Manage your settings and bio.' },
    { title: 'Connections', icon: <BookOpen size={28} />, color: 'from-emerald-400 to-teal-500', desc: 'How to engage with your matches.' },
    { title: 'Trust & Safety', icon: <Shield size={28} />, color: 'from-rose-400 to-pink-500', desc: 'Privacy, reporting, and guidelines.' },
  ];

  const faqs = [
    { question: 'How does the AI Smart Match work?', answer: 'Our AI analyzes the skills, experiences, and goals you provide in your Magic Profile. It then maps these against other users to find high-synergy connections, ensuring both mentors and learners get the most out of their interactions.' },
    { question: 'Is my personal data secure?', answer: 'Absolutely. We use enterprise-grade encryption for all user data. Your exact location and contact details are never shared with other users until you explicitly accept a connection request.' },
    { question: 'Can I be both a Mentor and a Learner?', answer: 'Currently, accounts are specialized to provide the best tailored dashboard experience. However, we are building a feature that will allow you to switch hats seamlessly in the future!' },
    { question: 'What is a Wisdom Circle?', answer: 'Wisdom Circles are safe, moderated group discussions where multiple learners can ask questions to a panel of mentors. It is perfect for broad topics like career transitions or industry trends.' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
  };

  return (
    <div className="min-h-screen w-screen bg-[#F8FAFC] dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col relative overflow-x-hidden text-slate-900 dark:text-white font-sans">
      
      {/* --- Soothing Background Orbs (Teal/Blue for Support) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity }} style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.15) 0%, transparent 70%)' }} className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw]" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)' }} className="absolute bottom-[10%] -right-[10%] w-[60vw] h-[60vw]" />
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

      <main className="relative z-10 flex-1 flex flex-col items-center px-6 pb-20 w-full max-w-7xl mx-auto">
        
        {/* Title Area */}
        <div className="text-center mb-10 w-full">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center px-4 py-1.5 mb-6 rounded-full bg-teal-100 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20 text-teal-600 dark:text-teal-400 font-semibold text-sm uppercase">
            <LifeBuoy size={16} className="mr-2" /> Help Center
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
            How can we help you today?
          </h1>
        </div>

        {/* --- Search Bar --- */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-3xl mb-16 relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
          <div className="relative flex items-center bg-white/80 dark:bg-[#151b2b]/80 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-2 shadow-xl">
            <div className="pl-4 pr-2 text-teal-500 dark:text-teal-400"><Search size={24} /></div>
            <input 
              type="text" 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
              placeholder="Search for guides, FAQs, or keywords..." 
              className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white text-lg py-4 px-2 placeholder-slate-400 dark:placeholder-gray-500" 
            />
            <button className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-3 rounded-xl font-bold transition-colors shadow-md hidden sm:block">
              Search
            </button>
          </div>
        </motion.div>

        {/* --- 4-Card Category Grid --- */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-20">
          {categories.map((cat, index) => (
            <motion.div key={index} variants={itemVariants} whileHover={{ y: -5, scale: 1.02 }} className="group cursor-pointer flex flex-col p-6 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/30 rounded-3xl shadow-lg dark:shadow-2xl transition-all">
              <div className={`p-4 rounded-2xl bg-gradient-to-br ${cat.color} text-white w-16 h-16 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{cat.title}</h3>
              <p className="text-slate-500 dark:text-gray-400 font-medium leading-relaxed">{cat.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Interactive FAQ Accordion --- */}
        <div className="w-full max-w-3xl flex flex-col">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">Frequently Asked Questions</h2>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <motion.div 
                  key={index} 
                  initial={false}
                  animate={{ backgroundColor: isOpen ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.4)" }}
                  className={`border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden transition-colors ${isOpen ? 'dark:bg-white/10' : 'dark:bg-white/5'} backdrop-blur-md shadow-sm`}
                >
                  <button 
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className="text-lg font-bold text-slate-800 dark:text-white pr-4">{faq.question}</span>
                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="text-slate-400 dark:text-gray-400 flex-shrink-0">
                      <ChevronDown size={24} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }} 
                        animate={{ height: 'auto', opacity: 1 }} 
                        exit={{ height: 0, opacity: 0 }} 
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-slate-600 dark:text-gray-300 leading-relaxed font-medium">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

      </main>
    </div>
  );
}