import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Sprout, Cog, ChefHat, Palette, PenTool, Landmark, 
  MessageCircle, Mic, Send, Sparkles, MoreVertical 
} from 'lucide-react';

export default function Community() {
  const navigate = useNavigate();
  
  // State to track if we are looking at the group list or inside a specific chat
  const [activeGroup, setActiveGroup] = useState(null);
  const [inputText, setInputText] = useState('');
  const [isSparking, setIsSparking] = useState(false);
  const messagesEndRef = useRef(null);

  // SMART ROUTING: Checks who is logged in before going back
  const handleBackToHome = () => {
    const role = localStorage.getItem('userRole');
    navigate(role === 'learner' ? '/learner-home' : '/home');
  };

  const groups = [
    { id: 1, name: "Agriculture", icon: <Sprout size={28} />, color: "from-emerald-500 to-green-400", members: "1.2k" },
    { id: 2, name: "Engineering", icon: <Cog size={28} />, color: "from-blue-600 to-cyan-400", members: "3.4k" },
    { id: 3, name: "Cooking", icon: <ChefHat size={28} />, color: "from-orange-500 to-amber-400", members: "5.1k" },
    { id: 4, name: "Arts", icon: <Palette size={28} />, color: "from-pink-500 to-rose-400", members: "2.8k" },
    { id: 5, name: "Design", icon: <PenTool size={28} />, color: "from-purple-500 to-indigo-400", members: "4.0k" },
    { id: 6, name: "Culture", icon: <Landmark size={28} />, color: "from-amber-600 to-red-500", members: "1.9k" },
  ];

  // Mock messages for the chat room
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Robert C.', text: 'Has anyone tried the new hydroponic setups?', isMe: false, time: '10:02 AM' },
    { id: 2, sender: 'Sarah J.', text: 'Yes! It saves about 30% water compared to soil.', isMe: false, time: '10:05 AM' },
  ]);

  // Auto-scroll to bottom of chat when new message is added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeGroup]);

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;
    
    setMessages([...messages, { id: Date.now(), sender: 'You', text: inputText, isMe: true, time: 'Now' }]);
    setInputText('');
  };

  const handleSparkGenerator = () => {
    setIsSparking(true);
    // Simulate AI thinking time
    setTimeout(() => {
      const sparks = [
        "Spark Topic: What is the most outdated practice in this field that people still use today?",
        "Spark Topic: If you had to teach a 10-year-old one skill from this industry, what would it be?",
        "Spark Topic: Share a failure you experienced early in your career and what it taught you."
      ];
      const randomSpark = sparks[Math.floor(Math.random() * sparks.length)];
      
      setMessages(prev => [...prev, { 
        id: Date.now(), sender: 'Spark AI', text: randomSpark, isAI: true, time: 'Now' 
      }]);
      setIsSparking(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen w-screen bg-[#F8FAFC] dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col relative overflow-hidden text-slate-900 dark:text-white font-sans">
      
      {/* --- Ambient Background Orbs --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity }} style={{ background: 'radial-gradient(circle, rgba(52,211,153,0.15) 0%, transparent 70%)' }} className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw]" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)' }} className="absolute bottom-[10%] -right-[10%] w-[60vw] h-[60vw]" />
      </div>

      <AnimatePresence mode="wait">
        
        {/* ========================================= */}
        {/* VIEW 1: THE GROUP DIRECTORY               */}
        {/* ========================================= */}
        {!activeGroup && (
          <motion.div 
            key="directory"
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="relative z-10 flex-1 flex flex-col items-center w-full overflow-y-auto scrollbar-hide"
          >
            {/* Header */}
            <header className="p-6 md:p-10 flex items-center justify-between max-w-7xl mx-auto w-full">
              <motion.button whileHover={{ x: -5 }} whileTap={{ scale: 0.95 }} onClick={handleBackToHome} className="flex items-center text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white transition-colors group px-4 py-2 bg-white/60 dark:bg-white/5 rounded-full backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-sm">
                <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> <span className="font-medium">Dashboard</span>
              </motion.button>
            </header>

            <div className="text-center mb-10 w-full px-6">
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center px-4 py-1.5 mb-6 rounded-full bg-emerald-100 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-semibold text-sm uppercase">
                <MessageCircle size={16} className="mr-2" /> Community
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">Wisdom Circles</h1>
              <p className="text-lg text-slate-500 dark:text-gray-400 max-w-2xl mx-auto font-medium">Join a group to share insights, ask questions, and spark new conversations.</p>
            </div>

            {/* Grid of Groups */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-[90%] max-w-6xl pb-20">
              {groups.map((group) => (
                <motion.button 
                  key={group.id} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveGroup(group)}
                  className="flex items-center p-6 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-emerald-400/50 dark:hover:border-emerald-400/50 rounded-3xl shadow-lg transition-all text-left group"
                >
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${group.color} text-white shadow-lg mr-6 group-hover:scale-110 transition-transform`}>
                    {group.icon}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">{group.name}</h2>
                    <p className="text-slate-500 dark:text-gray-400 font-medium text-sm">{group.members} Members</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* ========================================= */}
        {/* VIEW 2: THE CHAT INTERFACE                */}
        {/* ========================================= */}
        {activeGroup && (
          <motion.div 
            key="chat"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="relative z-10 flex flex-col w-full max-w-5xl mx-auto h-[100dvh] md:h-[90vh] md:mt-10 bg-white/80 dark:bg-[#111827]/80 backdrop-blur-2xl border-x md:border border-slate-200 dark:border-white/10 md:rounded-[40px] shadow-2xl overflow-hidden"
          >
            {/* Chat Header */}
            <header className="flex items-center justify-between p-4 md:p-6 bg-white dark:bg-white/5 border-b border-slate-200 dark:border-white/10 z-20">
              <div className="flex items-center">
                <button onClick={() => setActiveGroup(null)} className="p-2 mr-4 text-slate-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full transition-colors">
                  <ArrowLeft size={24} />
                </button>
                <div className={`p-2 rounded-xl bg-gradient-to-br ${activeGroup.color} text-white shadow-sm mr-4 hidden sm:block`}>
                  {activeGroup.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 dark:text-white leading-tight">{activeGroup.name} Circle</h2>
                  <p className="text-sm text-emerald-500 dark:text-emerald-400 font-medium">{activeGroup.members} online</p>
                </div>
              </div>

              {/* SPARK GENERATOR BUTTON */}
              <motion.button 
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={handleSparkGenerator}
                disabled={isSparking}
                className="flex items-center px-4 py-2 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-full font-bold shadow-lg hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all"
              >
                {isSparking ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}><Sparkles size={20} /></motion.div>
                ) : (
                  <><Sparkles size={20} className="mr-2" /> <span className="hidden sm:inline">Spark Topic</span></>
                )}
              </motion.button>
            </header>

            {/* Chat Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 scrollbar-hide">
              {messages.map((msg) => (
                <motion.div 
                  key={msg.id} 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col max-w-[80%] ${msg.isMe ? 'ml-auto items-end' : msg.isAI ? 'mx-auto items-center text-center max-w-[90%]' : 'mr-auto items-start'}`}
                >
                  {/* Sender Name */}
                  {!msg.isMe && !msg.isAI && <span className="text-xs font-bold text-slate-500 dark:text-gray-400 mb-1 ml-2">{msg.sender}</span>}
                  
                  {/* Bubble */}
                  <div className={`px-5 py-3 rounded-3xl shadow-sm 
                    ${msg.isMe ? 'bg-emerald-500 text-white rounded-tr-sm' 
                    : msg.isAI ? 'bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 border border-violet-500/30 text-violet-700 dark:text-violet-300 rounded-2xl shadow-[0_0_15px_rgba(168,85,247,0.15)]' 
                    : 'bg-white dark:bg-white/10 text-slate-800 dark:text-white border border-slate-100 dark:border-white/5 rounded-tl-sm'}`
                  }
                  >
                    {msg.isAI && <Sparkles size={16} className="inline mr-2 mb-1" />}
                    <span className="text-[15px] leading-relaxed font-medium">{msg.text}</span>
                  </div>
                  
                  {/* Timestamp */}
                  <span className={`text-[10px] text-slate-400 dark:text-gray-500 mt-1 ${msg.isMe ? 'mr-2' : msg.isAI ? '' : 'ml-2'}`}>{msg.time}</span>
                </motion.div>
              ))}
              <div ref={messagesEndRef} /> {/* Auto-scroll target */}
            </div>

            {/* WhatsApp-Style Input Footer */}
            <div className="p-4 bg-white/50 dark:bg-white/5 backdrop-blur-md border-t border-slate-200 dark:border-white/10">
              <form onSubmit={handleSendMessage} className="flex items-end gap-3 max-w-4xl mx-auto">
                
                {/* Text Input Pill */}
                <div className="flex-1 flex items-center bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-white/10 rounded-3xl px-4 py-2 shadow-sm min-h-[50px]">
                  <button type="button" className="text-slate-400 hover:text-emerald-500 transition-colors mr-3">
                    <MoreVertical size={22} />
                  </button>
                  <input 
                    type="text" 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Message..." 
                    className="flex-1 bg-transparent outline-none text-slate-800 dark:text-white placeholder-slate-400"
                  />
                </div>

                {/* Dynamic Mic / Send Button */}
                <motion.button 
                  type="submit"
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className={`p-4 rounded-full shadow-lg flex-shrink-0 flex items-center justify-center transition-colors
                    ${inputText.trim() ? 'bg-emerald-500 text-white' : 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30'}`}
                >
                  {inputText.trim() ? <Send size={24} className="ml-1" /> : <Mic size={24} />}
                </motion.button>
              </form>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}