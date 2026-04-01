import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Camera, Edit3, Save, MapPin, Link as LinkIcon, 
  Calendar, Users, Zap, BookOpen, UserCircle, Shield, Sparkles, ChevronDown 
} from 'lucide-react';

export default function MySettings() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  // Mock User Data with "gender" for dynamic avatars
  const [user, setUser] = useState({
    name: "Alex Johnson",
    gender: "male", // Options: 'male', 'female', 'neutral'
    headline: "Senior Software Engineer & UI/UX Alchemist | Bridging the gap between heavy backend architecture and beautiful user interfaces",
    location: "San Francisco, CA",
    website: "alexjohnson.design",
    joined: "March 2024",
    connections: 542,
    bio: "I build digital experiences that feel like magic. With 15 years in full-stack development, my goal is to bridge the gap between heavy backend architecture and beautiful, intuitive user interfaces.\n\nAlways exploring, always building, and always open to mentoring the next wave of creators.",
    skills: ["React 18", "Tailwind CSS", "Framer Motion", "System Architecture", "Mentorship", "Three.js", "Node.js", "GraphQL", "UI/UX Design", "Agile Leadership"]
  });

  const handleBackToHome = () => {
    const role = localStorage.getItem('userRole');
    navigate(role === 'learner' ? '/learner-home' : '/home');
  };

  const handleSave = () => {
    setIsEditing(false);
    alert("Profile saved successfully!");
  };

  // Dynamic Avatar Generator based on Gender
  const getAvatar = () => {
    if (user.gender === 'female') return "https://api.dicebear.com/7.x/micah/svg?seed=Jessica&backgroundColor=ffdfbf";
    if (user.gender === 'male') return "https://api.dicebear.com/7.x/micah/svg?seed=Alex&backgroundColor=b6e3f4";
    return "https://api.dicebear.com/7.x/micah/svg?seed=Riley&backgroundColor=c0aede";
  };

  return (
    <div className="min-h-screen w-screen bg-[#F4F4F5] dark:bg-[#09090B] transition-colors duration-500 flex flex-col font-sans pb-20 overflow-x-hidden text-slate-900 dark:text-white">
      
      {/* Background Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }} transition={{ duration: 8, repeat: Infinity }} style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)' }} className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw]" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)' }} className="absolute top-[20%] -right-[10%] w-[60vw] h-[60vw]" />
      </div>

      {/* --- Floating Navigation Bar --- */}
      <header className="sticky top-4 z-50 px-4 w-full flex justify-center">
        <div className="w-fit inline-flex bg-white/80 dark:bg-[#18181B]/80 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-full px-3 py-2.5 items-center justify-between shadow-lg gap-6 md:gap-12">
          <div className="flex items-center gap-3">
            <button onClick={handleBackToHome} className="p-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition-colors text-slate-800 dark:text-white">
              <ArrowLeft size={20} />
            </button>
            <div className="flex items-center gap-2 font-bold text-base md:text-lg whitespace-nowrap">
              <UserCircle size={22} className="text-indigo-500" /> 
              <span className="text-slate-900 dark:text-white">Account Profile</span>
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={`flex items-center px-5 py-2 rounded-full font-bold transition-all shadow-md text-sm md:text-base whitespace-nowrap
              ${isEditing 
                ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-emerald-500/20' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20'}`}
          >
            {isEditing ? <><Save size={16} className="mr-2" /> Save</> : <><Edit3 size={16} className="mr-2" /> Edit</>}
          </motion.button>
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto mt-6 px-4 flex flex-col gap-6">
        
        {/* ============================================== */}
        {/* HERO BANNER & AVATAR                           */}
        {/* ============================================== */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative">
          {/* Gradient Cover */}
          <div className="h-40 md:h-56 w-full rounded-[32px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
            {isEditing && (
              <button className="absolute top-4 right-4 flex items-center px-4 py-2 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white rounded-xl font-medium transition-colors border border-white/20">
                <Camera size={18} className="mr-2" /> <span className="hidden sm:inline">Change Cover</span>
              </button>
            )}
          </div>

          <div className="px-6 md:px-10 flex flex-col md:flex-row gap-6 items-center md:items-end -mt-12 md:-mt-16 relative z-10">
            {/* The Animated Avatar */}
            <div className="relative group flex-shrink-0">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-slate-100 dark:bg-black border-4 border-[#F4F4F5] dark:border-[#09090B] flex items-center justify-center shadow-xl overflow-hidden relative z-10">
                <motion.img 
                  animate={!isEditing ? { y: [0, -6, 0] } : {}} 
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  src={getAvatar()} 
                  alt="Avatar" 
                  className="w-full h-full object-cover relative z-10" 
                />
                
                {isEditing && (
                  <div className="absolute inset-0 z-20 bg-black/50 flex flex-col items-center justify-center backdrop-blur-sm">
                    <Camera size={24} className="text-white mb-1" />
                  </div>
                )}
              </div>
            </div>

            {/* Title Info & Gender Toggle */}
            <div className="flex-1 text-center md:text-left mb-2 md:mb-4 w-full">
              {isEditing ? (
                <div className="flex flex-col md:flex-row gap-3 mb-2 items-center md:items-start">
                  <input type="text" value={user.name} onChange={e => setUser({...user, name: e.target.value})} className="w-full max-w-xs text-2xl md:text-3xl font-black bg-white dark:bg-[#27272A] border border-indigo-500 rounded-xl px-4 py-2 outline-none text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-400" />
                  
                  <div className="relative">
                    <select 
                      value={user.gender} 
                      onChange={e => setUser({...user, gender: e.target.value})}
                      className="appearance-none w-full bg-white dark:bg-[#27272A] border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-white rounded-xl px-4 py-2 md:py-3 pr-10 outline-none focus:border-indigo-500 font-medium"
                    >
                      <option value="male">Male Avatar</option>
                      <option value="female">Female Avatar</option>
                      <option value="neutral">Neutral Avatar</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              ) : (
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-1 text-slate-900 dark:text-white">
                  {user.name} <Shield size={24} className="inline text-emerald-500 ml-2 mb-1" />
                </h1>
              )}
              
              {/* FIX: Replaced bg-clip-text gradient with a solid, high-contrast text color */}
              {isEditing ? (
                <textarea 
                  value={user.headline} 
                  onChange={e => setUser({...user, headline: e.target.value})} 
                  className="w-full max-w-lg text-base bg-white dark:bg-[#27272A] border border-indigo-500 rounded-xl px-4 py-2 outline-none text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-400 font-bold resize-none" 
                  rows="2"
                />
              ) : (
                <p className="text-base md:text-lg font-bold text-indigo-700 dark:text-indigo-400 leading-snug break-words">
                  {user.headline}
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* ============================================== */}
        {/* BENTO BOX GRID (Details, About, Skills)        */}
        {/* ============================================== */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
          
          <div className="md:col-span-1 flex flex-col gap-4">
            <div className="bg-white dark:bg-[#12121A] border border-slate-200 dark:border-white/5 rounded-[32px] p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-sm mb-6 flex items-center">
                <MapPin size={16} className="mr-2" /> Details
              </h3>
              
              <div className="space-y-5">
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-1">Location</label>
                  {isEditing ? <input type="text" value={user.location} onChange={e => setUser({...user, location: e.target.value})} className="w-full bg-slate-50 dark:bg-[#27272A] border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white rounded-lg px-3 py-1.5 outline-none focus:border-indigo-500" /> : <p className="font-medium text-slate-800 dark:text-slate-200">{user.location}</p>}
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-1">Website</label>
                  {isEditing ? <input type="text" value={user.website} onChange={e => setUser({...user, website: e.target.value})} className="w-full bg-slate-50 dark:bg-[#27272A] border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white rounded-lg px-3 py-1.5 outline-none focus:border-indigo-500" /> : <a href="#" className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center break-all"><LinkIcon size={14} className="mr-1 flex-shrink-0" /> {user.website}</a>}
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 block mb-1">Member Since</label>
                  <p className="font-medium text-slate-800 dark:text-slate-200 flex items-center"><Calendar size={14} className="mr-2 text-slate-400" /> {user.joined}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[32px] p-6 text-white shadow-lg relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform"><Users size={64} /></div>
              <h3 className="font-bold text-indigo-100 uppercase tracking-wider text-sm mb-1">Network</h3>
              <p className="text-4xl font-black">{user.connections}</p>
              <p className="text-sm font-medium text-indigo-200 mt-2">Active Connections</p>
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-6">
            
            <div className="bg-white dark:bg-[#12121A] border border-slate-200 dark:border-white/5 rounded-[32px] p-8 shadow-sm hover:border-indigo-500/30 transition-colors relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-bl-full pointer-events-none"></div>
              
              <h2 className="text-2xl font-black flex items-center gap-3 mb-6 text-slate-900 dark:text-white">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-xl"><BookOpen size={20} /></div>
                The Story
              </h2>
              
              {isEditing ? (
                <textarea 
                  value={user.bio} onChange={e => setUser({...user, bio: e.target.value})} 
                  className="w-full min-h-[160px] p-4 bg-slate-50 dark:bg-[#27272A] border-2 border-slate-300 dark:border-slate-600 rounded-2xl outline-none text-slate-900 dark:text-white leading-relaxed resize-none focus:border-indigo-500 transition-colors"
                />
              ) : (
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line text-[15px] md:text-base font-medium">
                  {user.bio}
                </p>
              )}
            </div>

            <div className="bg-white dark:bg-[#12121A] border border-slate-200 dark:border-white/5 rounded-[32px] p-8 shadow-sm hover:border-pink-500/30 transition-colors relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 dark:bg-pink-500/5 rounded-bl-full pointer-events-none"></div>

              <h2 className="text-2xl font-black flex items-center gap-3 mb-6 text-slate-900 dark:text-white">
                <div className="p-2 bg-pink-100 dark:bg-pink-500/20 text-pink-600 dark:text-pink-400 rounded-xl"><Zap size={20} /></div>
                Superpowers
              </h2>

              <div className="max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                <div className="flex flex-wrap gap-3">
                  {user.skills.map((skill, index) => (
                    <div key={index} className="px-5 py-2.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white rounded-full font-bold text-sm flex items-center shadow-sm hover:shadow-md transition-shadow">
                      <Sparkles size={14} className="mr-2 text-pink-500 flex-shrink-0" />
                      <span className="whitespace-nowrap">{skill}</span>
                      {isEditing && (
                        <button className="ml-3 p-1 rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 hover:bg-rose-500 hover:text-white transition-colors">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                  
                  {isEditing && (
                    <button className="px-5 py-2.5 border-2 border-dashed border-indigo-300 dark:border-indigo-500/50 text-indigo-600 dark:text-indigo-400 font-bold rounded-full text-sm hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors flex items-center whitespace-nowrap">
                      + Add New Skill
                    </button>
                  )}
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </main>
    </div>
  );
}