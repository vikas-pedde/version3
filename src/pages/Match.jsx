import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Search, ChevronRight, Sprout, ChefHat, Landmark, 
  HeartPulse, Cog, Film, Music, Compass, Sparkles, User, Star, 
  Send, Mic, MoreVertical, MessageCircle 
} from 'lucide-react';

export default function Match() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('explore');
  
  // --- NEW: CHAT STATE ---
  const [activeChat, setActiveChat] = useState(null);
  const [inputText, setInputText] = useState('');
  const [isSparking, setIsSparking] = useState(false);
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  // SMART ROUTING: Checks who is logged in before going back
  const handleBackToHome = () => {
    const role = localStorage.getItem('userRole');
    navigate(role === 'learner' ? '/learner-home' : '/home');
  };

  // Auto-scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeChat]);

  // --- DATA ---
  const categories = [
    { name: "Agriculture", desc: "Farming techniques and crop management.", icon: <Sprout size={28} />, color: "from-emerald-500 to-green-400" },
    { name: "Cooking", desc: "Culinary arts and restaurant operations.", icon: <ChefHat size={28} />, color: "from-orange-500 to-amber-400" },
    { name: "Engineering", desc: "Mechanical, software, and civil design.", icon: <Cog size={28} />, color: "from-blue-600 to-cyan-400" },
    { name: "Medical", desc: "Healthcare experiences and wellness.", icon: <HeartPulse size={28} />, color: "from-rose-500 to-red-400" }
  ];

  const recommendedMentors = [
    { name: "Robert Chen", role: "Retired Lead Engineer", match: "98%", bio: "30 years at Ford. Expert in complex tolerances.", color: "from-cyan-500 to-blue-600" },
    { name: "Sarah Jenkins", role: "Former CMO", match: "92%", bio: "Marketing veteran helping founders scale.", color: "from-pink-500 to-rose-500" }
  ];

  const filteredCategories = categories.filter(cat => cat.name.toLowerCase().includes(searchQuery.toLowerCase()) || cat.desc.toLowerCase().includes(searchQuery.toLowerCase()));

  // --- CHAT ACTIONS ---
  const handleOpenChat = (person) => {
    setActiveChat(person);
    // Load initial mock messages for this specific person
    setMessages([
      { id: 1, sender: person.name, text: `Hello! I saw we have a ${person.match} match. I would love to connect and share some insights.`, isMe: false, time: '10:00 AM' }
    ]);
  };

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: 'You', text: inputText, isMe: true, time: 'Now' }]);
    setInputText('');
  };

  const handleIcebreaker = () => {
    setIsSparking(true);
    setTimeout(() => {
      const sparks = [
        "AI Icebreaker: Ask them about the biggest challenge they faced in their first year in the industry.",
        "AI Icebreaker: Ask them what book or resource completely changed their perspective on their career.",
        "AI Icebreaker: Share a current project you are stuck on and ask how they would approach it."
      ];
      const randomSpark = sparks[Math.floor(Math.random() * sparks.length)];
      setMessages(prev => [...prev, { id: Date.now(), sender: 'AI Assistant', text: randomSpark, isAI: true, time: 'Now' }]);
      setIsSparking(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen w-screen bg-[#F8FAFC] dark:bg-[#0B0F19] transition-colors duration-500 flex flex-col relative overflow-x-hidden overflow-y-auto text-slate-900 dark:text-white font-sans scrollbar-hide">
      
      {/* Background Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 8, repeat: Infinity }} style={{ background: 'radial-gradient(circle, rgba(8,145,178,0.15) 0%, transparent 70%)' }} className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw]" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)' }} className="absolute bottom-[10%] -right-[10%] w-[60vw] h-[60vw]" />
      </div>

      <AnimatePresence mode="wait">
        
        {/* ========================================= */}
        {/* VIEW 1: THE DIRECTORY                     */}
        {/* ========================================= */}
        {!activeChat && (
          <motion.div 
            key="directory"
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="relative z-10 flex flex-col items-center w-full"
          >
            <header className="p-6 md:p-10 flex items-center justify-between max-w-7xl mx-auto w-full">
              <motion.button 
                whileHover={{ x: -5 }} whileTap={{ scale: 0.95 }} 
                onClick={handleBackToHome} 
                className="flex items-center text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white transition-colors group px-4 py-2 bg-white/60 dark:bg-white/5 rounded-full backdrop-blur-md border border-slate-200 dark:border-white/10"
              >
                <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> 
                <span className="font-medium">Back to Dashboard</span>
              </motion.button>
            </header>

            <main className="flex flex-col items-center px-6 pb-20 w-full">
              <div className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">Smart Match Directory</h1>
                <p className="text-lg text-slate-500 dark:text-gray-400 max-w-2xl mx-auto font-medium">Find the perfect connection to share wisdom and gain new perspectives.</p>
              </div>

              {/* TOGGLE SWITCH */}
              <div className="flex bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 p-1.5 rounded-full mb-12 relative shadow-sm dark:shadow-lg">
                {['explore', 'recommended'].map((tab) => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={`relative px-8 py-3 rounded-full text-lg font-bold transition-colors z-10 ${activeTab === tab ? 'text-white' : 'text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-gray-200'}`}>
                    {activeTab === tab && <motion.div layoutId="activeTabPill" className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full shadow-lg" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                    <span className="relative z-20 capitalize">{tab}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {/* EXPLORE TAB */}
                {activeTab === 'explore' && (
                  <motion.div key="explore" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full flex flex-col items-center">
                    <div className="w-[90%] md:w-[80%] max-w-5xl mb-10 relative group">
                      <div className="relative flex items-center bg-white/80 dark:bg-[#151b2b]/80 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-2 shadow-xl">
                        <div className="pl-4 pr-2 text-cyan-500 dark:text-cyan-400"><Sparkles size={24} /></div>
                        <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="E.g., I need help with mechanical tolerances..." className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-white text-lg py-4 px-2 placeholder-slate-400 dark:placeholder-gray-500" />
                        <button className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-3 rounded-xl font-semibold flex items-center shadow-md"><Search size={20} className="mr-2 hidden sm:block" /> Search</button>
                      </div>
                    </div>

                    <div className="w-[90%] md:w-[80%] max-w-5xl flex flex-col gap-4">
                      {filteredCategories.map((category, index) => (
                        <motion.div key={index} whileHover={{ scale: 1.01, x: 10 }} className="group cursor-pointer relative flex items-center justify-between p-6 bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 rounded-2xl transition-all shadow-sm dark:shadow-lg">
                          <div className="flex items-center gap-6 z-10">
                            <div className={`p-4 rounded-xl bg-gradient-to-br ${category.color} shadow-md`}><div className="text-white">{category.icon}</div></div>
                            <div>
                              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">{category.name}</h2>
                              <p className="text-slate-500 dark:text-gray-400 font-medium">{category.desc}</p>
                            </div>
                          </div>
                          <div className="z-10 text-slate-400 dark:text-gray-500 group-hover:text-slate-800 dark:group-hover:text-white transform group-hover:translate-x-2 transition-all"><ChevronRight size={32} /></div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* RECOMMENDED TAB */}
                {activeTab === 'recommended' && (
                  <motion.div key="recommended" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full flex flex-col items-center">
                    <div className="w-[90%] md:w-[80%] max-w-5xl flex flex-col gap-6">
                      {recommendedMentors.map((mentor, index) => (
                        <motion.div key={index} whileHover={{ scale: 1.01 }} className="relative flex flex-col md:flex-row items-center justify-between p-8 bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 rounded-3xl transition-all shadow-md dark:shadow-2xl">
                          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 z-10 text-center md:text-left w-full">
                            <div className="relative">
                              <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${mentor.color} flex items-center justify-center shadow-lg p-1`}>
                                <div className="w-full h-full bg-slate-100 dark:bg-[#0B0F19] rounded-full flex items-center justify-center text-slate-400 dark:text-white/50"><User size={40} /></div>
                              </div>
                              <div className="absolute -bottom-3 -right-3 bg-white dark:bg-white/10 backdrop-blur-xl border border-slate-200 dark:border-white/20 px-3 py-1 rounded-full flex items-center shadow-lg"><Star size={14} className="text-amber-500 dark:text-amber-400 mr-1" fill="currentColor" /><span className="text-sm font-bold text-slate-800 dark:text-white">{mentor.match}</span></div>
                            </div>
                            <div className="flex-1">
                              <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">{mentor.name}</h2>
                              <p className={`text-transparent bg-clip-text bg-gradient-to-r ${mentor.color} font-bold text-lg mb-4`}>{mentor.role}</p>
                              <p className="text-slate-600 dark:text-gray-300 leading-relaxed text-lg max-w-2xl">"{mentor.bio}"</p>
                            </div>
                            <div className="mt-6 md:mt-0 flex-shrink-0">
                              {/* NEW: Connect Now opens the 1-on-1 Chat! */}
                              <button onClick={() => handleOpenChat(mentor)} className="bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-800 dark:text-white border border-slate-300 dark:border-white/20 px-8 py-4 rounded-full font-bold transition-all shadow-sm dark:shadow-lg flex items-center">
                                Connect Now <MessageCircle size={20} className="ml-2" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </main>
          </motion.div>
        )}

        {/* ========================================= */}
        {/* VIEW 2: 1-ON-1 CHAT INTERFACE             */}
        {/* ========================================= */}
        {activeChat && (
          <motion.div 
            key="chat"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="relative z-10 flex flex-col w-full max-w-5xl mx-auto h-[100dvh] md:h-[90vh] md:mt-10 bg-white/80 dark:bg-[#111827]/80 backdrop-blur-2xl border-x md:border border-slate-200 dark:border-white/10 md:rounded-[40px] shadow-2xl overflow-hidden"
          >
            {/* Chat Header */}
            <header className="flex items-center justify-between p-4 md:p-6 bg-white dark:bg-white/5 border-b border-slate-200 dark:border-white/10 z-20">
              <div className="flex items-center">
                <button onClick={() => setActiveChat(null)} className="p-2 mr-4 text-slate-500 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full transition-colors">
                  <ArrowLeft size={24} />
                </button>
                <div className={`p-2 rounded-full bg-gradient-to-br ${activeChat.color} text-white shadow-sm mr-4 hidden sm:flex items-center justify-center w-12 h-12`}>
                  <User size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 dark:text-white leading-tight">{activeChat.name}</h2>
                  <p className="text-sm text-cyan-500 dark:text-cyan-400 font-medium">{activeChat.match} AI Match</p>
                </div>
              </div>

              {/* AI ICEBREAKER BUTTON */}
              <motion.button 
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={handleIcebreaker} disabled={isSparking}
                className="flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-bold shadow-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
              >
                {isSparking ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}><Sparkles size={20} /></motion.div>
                ) : (
                  <><Sparkles size={20} className="mr-2" /> <span className="hidden sm:inline">Icebreaker</span></>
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
                  {/* Bubble */}
                  <div className={`px-5 py-3 rounded-3xl shadow-sm 
                    ${msg.isMe ? 'bg-cyan-500 text-white rounded-tr-sm' 
                    : msg.isAI ? 'bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 rounded-2xl shadow-[0_0_15px_rgba(6,182,212,0.15)]' 
                    : 'bg-white dark:bg-white/10 text-slate-800 dark:text-white border border-slate-100 dark:border-white/5 rounded-tl-sm'}`
                  }>
                    {msg.isAI && <Sparkles size={16} className="inline mr-2 mb-1" />}
                    <span className="text-[15px] leading-relaxed font-medium">{msg.text}</span>
                  </div>
                  <span className={`text-[10px] text-slate-400 dark:text-gray-500 mt-1 ${msg.isMe ? 'mr-2' : msg.isAI ? '' : 'ml-2'}`}>{msg.time}</span>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* WhatsApp-Style Input Footer */}
            <div className="p-4 bg-white/50 dark:bg-white/5 backdrop-blur-md border-t border-slate-200 dark:border-white/10">
              <form onSubmit={handleSendMessage} className="flex items-end gap-3 max-w-4xl mx-auto">
                <div className="flex-1 flex items-center bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-white/10 rounded-3xl px-4 py-2 shadow-sm min-h-[50px]">
                  <button type="button" className="text-slate-400 hover:text-cyan-500 transition-colors mr-3"><MoreVertical size={22} /></button>
                  <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder="Message..." className="flex-1 bg-transparent outline-none text-slate-800 dark:text-white placeholder-slate-400" />
                </div>
                <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={`p-4 rounded-full shadow-lg flex-shrink-0 flex items-center justify-center transition-colors ${inputText.trim() ? 'bg-cyan-500 text-white' : 'bg-cyan-100 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/30'}`}>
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