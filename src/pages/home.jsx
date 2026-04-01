import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
// Notice UserPlus is added here!
import { Mic, Users, Search, Menu, X, User, UserPlus, LogOut, HelpCircle, Mail, Sun, Moon } from 'lucide-react';
import { useTheme } from '../ThemeContext'; 

export default function Home() {
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    { title: 'Magic Profile', icon: <Mic size={48} />, path: '/profile', desc: 'Speak your story, AI writes your bio.', color: 'from-pink-500 to-amber-400', glow: 'group-hover:shadow-[0_0_50px_rgba(236,72,153,0.4)]' },
    { title: 'Smart Match', icon: <Search size={48} />, path: '/match', desc: 'Find younger minds seeking your skills.', color: 'from-blue-600 to-cyan-400', glow: 'group-hover:shadow-[0_0_50px_rgba(6,182,212,0.4)]' },
    { title: 'Wisdom Circles', icon: <Users size={48} />, path: '/community', desc: 'Join groups of like-minded peers.', color: 'from-violet-600 to-fuchsia-500', glow: 'group-hover:shadow-[0_0_50px_rgba(168,85,247,0.4)]' },
  ];

  return (
    <div className="min-h-screen w-screen bg-[#F3F4F6] dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col p-6 md:p-10 relative overflow-hidden">
      
      {/* Background Orbs */}
      <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }} transition={{ duration: 8, repeat: Infinity }} className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-pink-300/40 dark:bg-pink-600/20 rounded-full blur-[100px] z-0 pointer-events-none" />
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} className="absolute bottom-[10%] -right-[10%] w-[50vw] h-[50vw] bg-violet-300/40 dark:bg-violet-600/10 rounded-full blur-[100px] z-0 pointer-events-none" />

      {/* --- SIDE MENU OVERLAY --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <div key="menu-overlay" className="fixed inset-0 z-50 flex">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsMenuOpen(false)} className="absolute inset-0 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm" />
            
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="relative w-80 h-full bg-white dark:bg-[#0B0F19] border-r border-slate-200 dark:border-white/10 p-8 flex flex-col shadow-2xl">
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Menu</h2>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 text-slate-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full"><X size={24} /></button>
              </div>
              <nav className="flex-1 flex flex-col gap-4">
                {[
                  { name: 'My Profile', icon: <User size={20} />, path: '/my-settings' },
                  { name: 'Invite Friends', icon: <UserPlus size={20} />, path: '/invite' }, // FIXED
                  { name: 'Help & Support', icon: <HelpCircle size={20} />, path: '/help' },
                  { name: 'Contact Us', icon: <Mail size={20} />, path: '/contact' }
                ].map((link, i) => (
                  <button key={i} onClick={() => { setIsMenuOpen(false); navigate(link.path); }} className="flex items-center px-4 py-4 text-slate-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-2xl transition-all">
                    <span className="text-indigo-500 mr-4">{link.icon}</span>
                    <span className="font-bold text-lg">{link.name}</span>
                  </button>
                ))}
              </nav>
              <button onClick={() => navigate('/')} className="flex items-center justify-center w-full py-4 mt-auto text-pink-500 bg-pink-50 dark:bg-pink-500/10 hover:bg-pink-100 dark:hover:bg-pink-500/20 rounded-2xl transition-colors">
                <LogOut size={20} className="mr-3" /> <span className="font-bold">Log Out</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- HEADER --- */}
      <header className="relative w-full flex items-center justify-between mb-10 z-20">
        <div className="flex items-center">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsMenuOpen(true)} className="p-3 mr-6 text-slate-800 dark:text-white bg-white/60 dark:bg-white/5 hover:bg-white/90 dark:hover:bg-white/10 rounded-full backdrop-blur-md shadow-sm border border-slate-200 dark:border-white/10">
            <Menu size={28} />
          </motion.button>
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">Mentor Mosaic</h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Transforming wisdom into digital legacy.</p>
          </div>
        </div>

        <motion.button whileHover={{ scale: 1.1, rotate: 15 }} whileTap={{ scale: 0.9 }} onClick={toggleTheme} className="p-3 rounded-full backdrop-blur-md border shadow-lg bg-white/80 border-slate-200 text-indigo-500 dark:bg-white/10 dark:border-white/10 dark:text-pink-300">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={isDarkMode ? 'dark' : 'light'} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.2 }}>
              {isDarkMode ? <Moon size={24} fill="currentColor" /> : <Sun size={24} fill="currentColor" />}
            </motion.div>
          </AnimatePresence>
        </motion.button>
      </header>

      {/* --- Features Grid --- */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-around gap-6 z-10 w-full">
        {features.map((feature, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} whileHover={{ scale: 1.03, y: -10 }} onClick={() => navigate(feature.path)} className="w-full md:w-[30%] aspect-square md:aspect-auto md:h-[85%] cursor-pointer">
            <motion.div animate={{ y: [-6, 6, -6] }} transition={{ duration: 6, repeat: Infinity, delay: i * 0.3 }} className={`group w-full h-full rounded-[60px] flex flex-col items-center justify-center text-center p-10 bg-white/60 dark:bg-white/5 border border-white/50 dark:border-white/10 hover:border-pink-400/50 dark:hover:border-pink-400/50 backdrop-blur-xl transition-all shadow-lg dark:shadow-2xl overflow-hidden ${feature.glow}`}>
              <div className={`p-1.5 rounded-full bg-gradient-to-br ${feature.color} shadow-lg mb-6 group-hover:scale-110 transition-transform`}>
                <div className="text-white p-6 bg-white/30 dark:bg-black/40 backdrop-blur-sm rounded-full">{feature.icon}</div>
              </div>
              <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-3">{feature.title}</h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg font-medium">{feature.desc}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}