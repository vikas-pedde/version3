import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './ThemeContext';

import Login from './pages/Login';
import Home from './pages/home';
import LearnerHome from './pages/LearnerHome';
import MagicProfile from './pages/MagicProfile';
import Match from './pages/Match';
import SolveProblem from './pages/SolveProblem';
import Contact from './pages/Contact';
import Help from './pages/Help';
import Invite from './pages/Invite';
import LearnerProfile from './pages/LearnerProfile';
import Community from './pages/Community';
import MySettings from './pages/MySettings'; // NEW: Import MySettings

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen font-sans transition-colors duration-500 bg-[#FAFAFA] dark:bg-[#0B0F19]">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/learner-home" element={<LearnerHome />} />
            <Route path="/profile" element={<MagicProfile />} />
            <Route path="/match" element={<Match />} />
            <Route path="/solve" element={<SolveProblem />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/help" element={<Help />} />
            <Route path="/invite" element={<Invite />} />
            <Route path="/learner-profile" element={<LearnerProfile />} />
            <Route path="/community" element={<Community />} />
            <Route path="/my-settings" element={<MySettings />} /> {/* NEW: Add Route */}
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;