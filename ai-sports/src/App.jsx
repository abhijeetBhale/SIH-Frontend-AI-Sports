// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Header from "./components/Header";
// import Hero from "./components/Hero";
// import AthletePortal from "./components/AthletePortal";
// import Dashboard from "./components/Dashboard";
// import Footer from "./components/Footer";

// export default function App() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header />
//       <main className="flex-1 container mx-auto px-4 md:px-6 py-8">
//         <Routes>
//           <Route path="/" element={<Hero />} />
//           <Route path="/athlete" element={<AthletePortal />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="*" element={<Hero />} />
//         </Routes>
//       </main>
//       <Footer />
//     </div>
//   );
// }

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, Play, Trophy, Users, Target, Clock, Search, Filter, MapPin, 
  Medal, Book, ChevronDown, ChevronUp, ExternalLink, BarChart3, 
  TrendingUp, Globe, Heart, User, LogIn, UserPlus, Camera, Star,
  ThumbsUp, MessageCircle, Share2, Eye, Award, Home, PlusCircle,
  Settings, Bell, Calendar, IndianRupee, Activity, Zap
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';

// Indian Sports Mock Data
const indianAthleteData = [
  { id: 1, name: "Priya Sharma", sport: "Kabaddi", state: "Haryana", city: "Rohtak", score: 92, age: 19, position: "Raider", lastAssessment: "2025-09-10", scholarshipAmount: 50000 },
  { id: 2, name: "Arjun Singh", sport: "Wrestling", state: "Punjab", city: "Jalandhar", score: 88, age: 20, position: "74kg", lastAssessment: "2025-09-08", scholarshipAmount: 75000 },
  { id: 3, name: "Anjali Verma", sport: "Badminton", state: "Telangana", city: "Hyderabad", score: 95, age: 18, position: "Singles", lastAssessment: "2025-09-12", scholarshipAmount: 60000 },
  { id: 4, name: "Rohit Patel", sport: "Kho Kho", state: "Maharashtra", city: "Pune", score: 91, age: 17, position: "Chaser", lastAssessment: "2025-09-09", scholarshipAmount: 40000 },
  { id: 5, name: "Kavya Nair", sport: "Football", state: "Kerala", city: "Kochi", score: 89, age: 19, position: "Midfielder", lastAssessment: "2025-09-11", scholarshipAmount: 55000 },
  { id: 6, name: "Vikram Yadav", sport: "Kabaddi", state: "Uttar Pradesh", city: "Lucknow", score: 93, age: 20, position: "Defender", lastAssessment: "2025-09-13", scholarshipAmount: 45000 }
];

const stateWiseData = [
  { state: "Haryana", count: 245, avgScore: 87, topSport: "Wrestling" },
  { state: "Punjab", count: 198, avgScore: 89, topSport: "Kabaddi" },
  { state: "Kerala", count: 312, avgScore: 91, topSport: "Football" },
  { state: "Telangana", count: 167, avgScore: 85, topSport: "Badminton" },
  { state: "Maharashtra", count: 234, avgScore: 88, topSport: "Kho Kho" },
  { state: "Uttar Pradesh", count: 189, avgScore: 86, topSport: "Kabaddi" }
];

const performanceData = [
  { month: "Jan", scouts: 120, assessments: 340, scholarships: 15 },
  { month: "Feb", scouts: 150, assessments: 420, scholarships: 22 },
  { month: "Mar", scouts: 180, assessments: 510, scholarships: 28 },
  { month: "Apr", scouts: 220, assessments: 640, scholarships: 35 },
  { month: "May", scouts: 260, assessments: 780, scholarships: 42 },
  { month: "Jun", scouts: 300, assessments: 890, scholarships: 50 }
];

const mockUserProfile = {
  name: "Rahul Kumar",
  sport: "Kabaddi",
  age: 19,
  state: "Haryana",
  city: "Sonipat",
  position: "All-rounder",
  assessments: 12,
  avgScore: 87,
  scholarshipEarned: 35000,
  pastResults: [
    { date: "2025-09-01", speed: 85, agility: 90, strength: 88, technique: 82, aiAnalysis: "Excellent raiding technique with strong ankle hold. Work on defensive positioning." },
    { date: "2025-08-15", speed: 82, agility: 87, strength: 85, technique: 80, aiAnalysis: "Good overall performance. Focus on improving tackle success rate." },
    { date: "2025-08-01", speed: 80, agility: 85, strength: 83, technique: 78, aiAnalysis: "Solid foundation. Enhance breath control and chain breaking techniques." }
  ]
};

const socialPosts = [
  {
    id: 1,
    author: "Priya Sharma",
    authorType: "athlete",
    sport: "Kabaddi",
    content: "Just completed my morning training session! Working on improving my raiding speed. 🏃‍♀️💪 #KabaddiTraining #MorningWorkout",
    image: "/api/placeholder/400/300",
    likes: 45,
    comments: 12,
    shares: 8,
    timestamp: "2 hours ago",
    trending: true
  },
  {
    id: 2,
    author: "Coach Rajesh Gupta",
    authorType: "coach",
    sport: "Wrestling",
    content: "Proud of my students who qualified for the state championship! Hard work always pays off. Training schedule for next week posted. 🤼‍♂️🏆",
    likes: 67,
    comments: 23,
    shares: 15,
    timestamp: "5 hours ago",
    trending: false
  },
  {
    id: 3,
    author: "Anjali Verma",
    authorType: "athlete",
    sport: "Badminton",
    content: "AI analysis showed 95% accuracy in my smash technique! Thanks to @BharatiyaKhelTalent platform for the detailed insights. 🏸✨",
    likes: 89,
    comments: 31,
    shares: 22,
    timestamp: "1 day ago",
    trending: true
  }
];

const aiPerformanceMetrics = {
  overallScore: 87,
  breakdown: {
    technique: 92,
    speed: 84,
    agility: 89,
    strength: 85,
    endurance: 82
  },
  aiInsights: [
    "Exceptional technique execution with 92% accuracy",
    "Speed can be improved by 15% with targeted interval training",
    "Agility scores are above average for your age group",
    "Consider strength training for better performance",
    "Endurance training recommended for longer match duration"
  ],
  comparisonData: [
    { metric: 'Technique', user: 92, average: 75, elite: 95 },
    { metric: 'Speed', user: 84, average: 78, elite: 92 },
    { metric: 'Agility', user: 89, average: 72, elite: 94 },
    { metric: 'Strength', user: 85, average: 80, elite: 91 },
    { metric: 'Endurance', user: 82, average: 76, elite: 89 }
  ]
};

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// App State Management
const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  
  return (
    <div>
      {children}
    </div>
  );
};

// Components
const Header = ({ currentPage, setCurrentPage, user, setUser }) => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authType, setAuthType] = useState('login');
  
  return (
    <motion.header 
      className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setCurrentPage('home')}
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full flex items-center justify-center">
              <Trophy className="h-5 w-5 text-blue-600" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
              भारतीय खेल टैलेंट
            </span>
          </motion.div>
          
          <nav className="hidden md:flex space-x-6">
            {[
              { key: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
              { key: 'dashboard', label: 'Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
              { key: 'athletes', label: 'Athletes', icon: <Users className="w-4 h-4" /> },
              { key: 'social', label: 'Community', icon: <MessageCircle className="w-4 h-4" /> },
              { key: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> }
            ].map((tab) => (
              <motion.button
                key={tab.key}
                onClick={() => setCurrentPage(tab.key)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage === tab.key 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:text-orange-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </motion.button>
            ))}
          </nav>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <Bell className="w-6 h-6 text-gray-600 cursor-pointer hover:text-orange-600" />
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold cursor-pointer">
                  {user.name?.charAt(0) || 'U'}
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <motion.button
                  className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-orange-600 font-medium"
                  onClick={() => { setAuthType('login'); setShowAuthModal(true); }}
                  whileHover={{ scale: 1.05 }}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </motion.button>
                <motion.button
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-green-500 text-white rounded-lg font-medium"
                  onClick={() => { setAuthType('register'); setShowAuthModal(true); }}
                  whileHover={{ scale: 1.05 }}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register</span>
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {showAuthModal && (
        <AuthModal 
          type={authType} 
          onClose={() => setShowAuthModal(false)}
          onSuccess={(userData) => {
            setUser(userData);
            setShowAuthModal(false);
            setCurrentPage('profile');
          }}
        />
      )}
    </motion.header>
  );
};

const AuthModal = ({ type, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    sport: 'Kabaddi',
    state: 'Haryana',
    city: '',
    userType: 'athlete'
  });
  
  const indianStates = [
    "Haryana", "Punjab", "Kerala", "Telangana", "Maharashtra", "Uttar Pradesh",
    "Tamil Nadu", "Karnataka", "Gujarat", "Rajasthan", "West Bengal", "Odisha"
  ];
  
  const indianSports = ["Kabaddi", "Wrestling", "Kho Kho", "Football", "Badminton"];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock authentication
    const userData = {
      id: Date.now(),
      ...formData,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    onSuccess(userData);
  };
  
  return (
    <motion.div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div 
        className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
      >
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {type === 'login' ? 'Welcome Back' : 'Join Bharatiya Khel Talent'}
          </h2>
          <p className="text-gray-600 mt-2">
            {type === 'login' ? 'Sign in to your account' : 'Create your account to get started'}
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {type === 'register' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">User Type</label>
                <select
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
                  value={formData.userType}
                  onChange={(e) => setFormData({...formData, userType: e.target.value})}
                >
                  <option value="athlete">Athlete</option>
                  <option value="coach">Coach</option>
                  <option value="scout">Scout</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Primary Sport</label>
                <select
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
                  value={formData.sport}
                  onChange={(e) => setFormData({...formData, sport: e.target.value})}
                >
                  {indianSports.map(sport => (
                    <option key={sport} value={sport}>{sport}</option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                  <select
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
                    value={formData.state}
                    onChange={(e) => setFormData({...formData, state: e.target.value})}
                  >
                    {indianStates.map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    placeholder="Your city"
                  />
                </div>
              </div>
            </>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Enter your email"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Enter your password"
            />
          </div>
          
          <div className="flex space-x-4 pt-4">
            <motion.button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Cancel
            </motion.button>
            <motion.button
              type="submit"
              className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-500 to-green-500 text-white rounded-lg font-medium"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {type === 'login' ? 'Sign In' : 'Create Account'}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <motion.div 
          className="text-center max-w-4xl mx-auto"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-white to-green-600 bg-clip-text text-transparent leading-tight"
            variants={fadeInUp}
          >
            भारतीय खेल टैलेंट AI
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-600 mb-4 leading-relaxed"
            variants={fadeInUp}
          >
            Discover and Nurture India's Sports Champions
          </motion.p>
          
          <motion.p 
            className="text-lg text-gray-500 mb-8"
            variants={fadeInUp}
          >
            AI-powered talent identification for Kabaddi, Wrestling, Kho Kho, Football & Badminton
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            variants={fadeInUp}
          >
            <CTAButton 
              primary 
              icon={<BarChart3 className="w-5 h-5" />}
              text="Explore Dashboard"
            />
            <CTAButton 
              icon={<Upload className="w-5 h-5" />}
              text="Upload Performance"
            />
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-5 gap-6"
            variants={staggerChildren}
          >
            {[
              { name: "Kabaddi", icon: "🤼", desc: "Traditional Indian sport" },
              { name: "Wrestling", icon: "🤼‍♂️", desc: "Olympic discipline" },
              { name: "Kho Kho", icon: "🏃‍♂️", desc: "Indigenous tag game" },
              { name: "Football", icon: "⚽", desc: "Growing popularity" },
              { name: "Badminton", icon: "🏸", desc: "Racket sport excellence" }
            ].map((sport, index) => (
              <motion.div 
                key={index}
                className="bg-white/70 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/50"
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-3xl mb-2">{sport.icon}</div>
                <h3 className="font-bold text-gray-800 mb-1">{sport.name}</h3>
                <p className="text-xs text-gray-600">{sport.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const CTAButton = ({ primary = false, icon, text, onClick }) => {
  return (
    <motion.button
      className={`flex items-center space-x-2 px-8 py-4 rounded-full font-semibold text-lg shadow-lg transition-all duration-300 ${
        primary 
          ? 'bg-gradient-to-r from-orange-600 to-green-600 text-white hover:shadow-xl hover:shadow-orange-500/25' 
          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
      }`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      {icon}
      <span>{text}</span>
    </motion.button>
  );
};

const Dashboard = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Sports Talent Dashboard</h2>
          <p className="text-xl text-gray-600">Comprehensive insights across Indian sports talent</p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <StateWiseDistribution />
          <PerformanceGrowthChart />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <StatsCard title="Total Athletes" value="1,245" icon={<Users />} color="from-blue-500 to-blue-600" />
          <StatsCard title="Active Scouts" value="89" icon={<Eye />} color="from-green-500 to-green-600" />
          <StatsCard title="Scholarships" value="₹12.5L" icon={<IndianRupee />} color="from-orange-500 to-orange-600" />
          <StatsCard title="AI Assessments" value="2,456" icon={<Zap />} color="from-purple-500 to-purple-600" />
        </div>
        
        <AthleteSearchTable />
      </div>
    </section>
  );
};

const StatsCard = ({ title, value, icon, color }) => {
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-lg p-6"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-2">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
        <div className={`w-12 h-12 bg-gradient-to-r ${color} rounded-xl flex items-center justify-center text-white`}>
          {React.cloneElement(icon, { className: 'w-6 h-6' })}
        </div>
      </div>
    </motion.div>
  );
};

const StateWiseDistribution = () => {
  const COLORS = ['#FF7A00', '#00A651', '#0066CC', '#FF6B35', '#8B5CF6', '#EF4444'];
  
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-lg p-6"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <MapPin className="w-6 h-6 mr-2 text-orange-600" />
        State-wise Talent Distribution
      </h3>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={stateWiseData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ state, count }) => `${state}: ${count}`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="count"
            >
              {stateWiseData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`${value} athletes`, 'Count']} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mt-4">
        {stateWiseData.map((state, index) => (
          <div key={state.state} className="flex items-center space-x-2 text-sm">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <div>
              <span className="font-semibold">{state.state}</span>
              <div className="text-gray-500 text-xs">{state.topSport} • Avg: {state.avgScore}</div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const PerformanceGrowthChart = () => {
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-lg p-6"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <TrendingUp className="w-6 h-6 mr-2 text-green-600" />
        Platform Growth & Scholarships
      </h3>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value, name) => [
              name === 'scholarships' ? `₹${value}K` : value,
              name === 'scouts' ? 'Active Scouts' : 
              name === 'assessments' ? 'AI Assessments' : 'Scholarships Awarded'
            ]} />
            <Line 
              type="monotone" 
              dataKey="scouts" 
              stroke="#FF7A00" 
              strokeWidth={3}
              dot={{ fill: '#FF7A00', strokeWidth: 2, r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="assessments" 
              stroke="#00A651" 
              strokeWidth={3}
              dot={{ fill: '#00A651', strokeWidth: 2, r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="scholarships" 
              stroke="#0066CC" 
              strokeWidth={3}
              dot={{ fill: '#0066CC', strokeWidth: 2, r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

const AthleteSearchTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSport, setSelectedSport] = useState('All');
  const [selectedState, setSelectedState] = useState('All');
  
  const filteredAthletes = indianAthleteData.filter(athlete => {
    const matchesSearch = athlete.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         athlete.sport.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         athlete.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSport = selectedSport === 'All' || athlete.sport === selectedSport;
    const matchesState = selectedState === 'All' || athlete.state === selectedState;
    
    return matchesSearch && matchesSport && matchesState;
  });
  
  const sports = ['All', ...new Set(indianAthleteData.map(a => a.sport))];
  const states = ['All', ...new Set(indianAthleteData.map(a => a.state))];
  
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <Users className="w-6 h-6 mr-2 text-orange-600" />
        Athlete Search & Discovery
      </h3>
      
      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name, sport, or city..."
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select
          className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          value={selectedSport}
          onChange={(e) => setSelectedSport(e.target.value)}
        >
          {sports.map(sport => (
            <option key={sport} value={sport}>{sport}</option>
          ))}
        </select>
        
        <select
          className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
        >
          {states.map(state => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>
      
      {/* Results Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Athlete</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Sport</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Location</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">AI Score</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Scholarship</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredAthletes.map((athlete, index) => (
              <motion.tr 
                key={athlete.id}
                className="border-b border-gray-100 hover:bg-orange-50 transition-colors"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {athlete.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">{athlete.name}</div>
                      <div className="text-sm text-gray-500">{athlete.position} • Age {athlete.age}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    {athlete.sport}
                  </span>
                </td>
                <td className="py-4 px-4 text-gray-600">
                  <div>
                    <div className="font-medium">{athlete.city}</div>
                    <div className="text-sm text-gray-500">{athlete.state}</div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center">
                    <span className={`font-bold text-lg ${
                      athlete.score >= 90 ? 'text-green-600' : 
                      athlete.score >= 80 ? 'text-orange-600' : 'text-gray-600'
                    }`}>
                      {athlete.score}
                    </span>
                    <div className="ml-2 w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          athlete.score >= 90 ? 'bg-green-500' : 
                          athlete.score >= 80 ? 'bg-orange-500' : 'bg-gray-500'
                        }`}
                        style={{ width: `${athlete.score}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-green-600 font-semibold">
                    ₹{(athlete.scholarshipAmount / 1000).toFixed(0)}K
                  </span>
                </td>
                <td className="py-4 px-4">
                  <motion.button 
                    className="bg-gradient-to-r from-orange-500 to-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Profile
                  </motion.button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {filteredAthletes.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p>No athletes found matching your search criteria.</p>
        </div>
      )}
    </motion.div>
  );
};

const AthleteProfile = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  
  const handleVideoUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    setShowAIAnalysis(false);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };
  
  const generateAIAnalysis = () => {
    setShowAIAnalysis(true);
  };
  
  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-green-50 min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div 
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-orange-500 to-green-500 px-8 py-12">
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {mockUserProfile.name.charAt(0)}
              </div>
              <div className="text-center md:text-left text-white">
                <h1 className="text-3xl font-bold mb-2">{mockUserProfile.name}</h1>
                <p className="text-xl opacity-90 mb-2">{mockUserProfile.sport} • {mockUserProfile.position}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                  <span>📍 {mockUserProfile.city}, {mockUserProfile.state}</span>
                  <span>🎂 {mockUserProfile.age} years old</span>
                  <span>📊 {mockUserProfile.assessments} assessments</span>
                  <span>💰 ₹{(mockUserProfile.scholarshipEarned/1000)}K earned</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <div className="border-b border-gray-200 px-8">
            <nav className="flex space-x-8">
              {[
                { key: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
                { key: 'upload', label: 'Upload Video', icon: <Upload className="w-4 h-4" /> },
                { key: 'analysis', label: 'AI Analysis', icon: <Zap className="w-4 h-4" /> },
                { key: 'history', label: 'Performance History', icon: <Activity className="w-4 h-4" /> }
              ].map((tab) => (
                <motion.button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium transition-colors ${
                    activeTab === tab.key 
                      ? 'border-orange-500 text-orange-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                  whileHover={{ y: -2 }}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </motion.button>
              ))}
            </nav>
          </div>
          
          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'overview' && (
              <motion.div 
                className="space-y-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-blue-800 mb-2">Current Score</h3>
                    <p className="text-3xl font-bold text-blue-600">{mockUserProfile.avgScore}</p>
                    <p className="text-sm text-blue-600">Above average performer</p>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-green-800 mb-2">Scholarship Earned</h3>
                    <p className="text-3xl font-bold text-green-600">₹{(mockUserProfile.scholarshipEarned/1000)}K</p>
                    <p className="text-sm text-green-600">Performance based</p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-purple-800 mb-2">Assessments</h3>
                    <p className="text-3xl font-bold text-purple-600">{mockUserProfile.assessments}</p>
                    <p className="text-sm text-purple-600">Regular improvement</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Performance Trend</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockUserProfile.pastResults}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Line type="monotone" dataKey="speed" stroke="#FF7A00" strokeWidth={2} />
                        <Line type="monotone" dataKey="agility" stroke="#00A651" strokeWidth={2} />
                        <Line type="monotone" dataKey="strength" stroke="#0066CC" strokeWidth={2} />
                        <Line type="monotone" dataKey="technique" stroke="#8B5CF6" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            )}
            
            {activeTab === 'upload' && (
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Upload Performance Video</h3>
                  <p className="text-gray-600">Upload your training or match video for AI-powered analysis</p>
                </div>
                
                <motion.div 
                  className="bg-white border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:border-orange-400 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  <Upload className="w-16 h-16 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Drop your video here</h3>
                  <p className="text-gray-600 mb-6">Or click to browse files (MP4, MOV, AVI supported)</p>
                  
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    accept="video/*" 
                    className="hidden" 
                    onChange={handleVideoUpload}
                  />
                  
                  <motion.button
                    className="bg-gradient-to-r from-orange-500 to-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                    onClick={() => fileInputRef.current?.click()}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Choose Video File
                  </motion.button>
                  
                  {isUploading && (
                    <motion.div 
                      className="mt-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <div className="bg-gray-200 rounded-full h-4 mb-2">
                        <motion.div 
                          className="bg-gradient-to-r from-orange-500 to-green-500 rounded-full h-4"
                          initial={{ width: 0 }}
                          animate={{ width: `${uploadProgress}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                      <p className="text-sm text-gray-600">Uploading... {uploadProgress}%</p>
                    </motion.div>
                  )}
                </motion.div>
                
                {uploadProgress === 100 && (
                  <motion.button
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
                    onClick={generateAIAnalysis}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Zap className="w-5 h-5 inline mr-2" />
                    Generate AI Analysis
                  </motion.button>
                )}
              </motion.div>
            )}
            
            {activeTab === 'analysis' && (
              <motion.div 
                className="space-y-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {showAIAnalysis ? (
                  <AIAnalysisResults />
                ) : (
                  <div className="text-center py-12">
                    <Zap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-600 mb-2">No Analysis Available</h3>
                    <p className="text-gray-500">Upload a video to get AI-powered performance analysis</p>
                  </div>
                )}
              </motion.div>
            )}
            
            {activeTab === 'history' && (
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <h3 className="text-2xl font-bold text-gray-800">Performance History</h3>
                <div className="space-y-4">
                  {mockUserProfile.pastResults.map((result, index) => (
                    <motion.div 
                      key={index}
                      className="bg-gray-50 rounded-xl p-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-bold text-gray-800">Assessment - {result.date}</h4>
                          <p className="text-gray-600 text-sm">{mockUserProfile.sport} Performance Analysis</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-orange-600">
                            {Math.round((result.speed + result.agility + result.strength + result.technique) / 4)}
                          </div>
                          <div className="text-sm text-gray-500">Overall Score</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        {Object.entries(result).slice(1, 5).map(([metric, value]) => (
                          <div key={metric} className="text-center">
                            <div className="text-lg font-bold text-gray-800">{value}</div>
                            <div className="text-sm text-gray-500 capitalize">{metric}</div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="bg-blue-50 rounded-lg p-4">
                        <p className="text-sm text-blue-800">
                          <strong>AI Insights:</strong> {result.aiAnalysis}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const AIAnalysisResults = () => {
  return (
    <motion.div 
      className="space-y-8"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Overall Score */}
      <div className="text-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-2">AI Performance Score</h3>
        <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
          {aiPerformanceMetrics.overallScore}
        </div>
        <p className="text-lg text-gray-600">Excellent Performance - Above Elite Level</p>
      </div>
      
      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Performance Metrics */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h4 className="text-xl font-bold text-gray-800 mb-6">Performance Breakdown</h4>
          <div className="space-y-4">
            {Object.entries(aiPerformanceMetrics.breakdown).map(([metric, value]) => (
              <motion.div 
                key={metric}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-700 capitalize">{metric}</span>
                  <span className="text-2xl font-bold text-orange-600">{value}</span>
                </div>
                <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-orange-500 to-green-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Comparison Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h4 className="text-xl font-bold text-gray-800 mb-6">Performance Comparison</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={aiPerformanceMetrics.comparisonData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="You" dataKey="user" stroke="#FF7A00" fill="#FF7A00" fillOpacity={0.3} />
                <Radar name="Average" dataKey="average" stroke="#00A651" fill="#00A651" fillOpacity={0.1} />
                <Radar name="Elite" dataKey="elite" stroke="#0066CC" fill="#0066CC" fillOpacity={0.1} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* AI Insights */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h4 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <Zap className="w-6 h-6 mr-2 text-yellow-500" />
          AI-Powered Insights & Recommendations
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aiPerformanceMetrics.aiInsights.map((insight, index) => (
            <motion.div 
              key={index}
              className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start space-x-3">
                <Star className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">{insight}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* MediaPipe Analysis */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <Activity className="w-6 h-6 mr-2 text-green-500" />
          Technical Analysis (MediaPipe Pose Detection)
        </h4>
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">98%</div>
              <div className="text-sm text-gray-600">Pose Accuracy</div>
              <p className="text-xs text-gray-500 mt-1">Body alignment and posture detection</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">45</div>
              <div className="text-sm text-gray-600">Key Points Tracked</div>
              <p className="text-xs text-gray-500 mt-1">Real-time motion analysis</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">92%</div>
              <div className="text-sm text-gray-600">Movement Efficiency</div>
              <p className="text-xs text-gray-500 mt-1">Optimized motion patterns</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const SocialFeed = () => {
  const [selectedSport, setSelectedSport] = useState('All');
  const [selectedFilter, setSelectedFilter] = useState('trending');
  
  const filteredPosts = socialPosts.filter(post => {
    const matchesSport = selectedSport === 'All' || post.sport === selectedSport;
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'trending' && post.trending) ||
                         (selectedFilter === 'athletes' && post.authorType === 'athlete') ||
                         (selectedFilter === 'coaches' && post.authorType === 'coach');
    return matchesSport && matchesFilter;
  });
  
  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Sports Community</h2>
          <p className="text-xl text-gray-600">Connect with athletes, coaches, and sports enthusiasts</p>
        </motion.div>
        
        {/* Filters */}
        <motion.div 
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {['all', 'trending', 'athletes', 'coaches'].map((filter) => (
                <motion.button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                    selectedFilter === filter 
                      ? 'bg-orange-500 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {filter} {filter === 'trending' && '🔥'}
                </motion.button>
              ))}
            </div>
            
            <select
              className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500"
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
            >
              <option value="All">All Sports</option>
              <option value="Kabaddi">Kabaddi</option>
              <option value="Wrestling">Wrestling</option>
              <option value="Kho Kho">Kho Kho</option>
              <option value="Football">Football</option>
              <option value="Badminton">Badminton</option>
            </select>
          </div>
        </motion.div>
        
        {/* Posts Feed */}
        <div className="space-y-6">
          {filteredPosts.map((post, index) => (
            <motion.div 
              key={post.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Post Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold">
                    {post.author.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-bold text-gray-800">{post.author}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        post.authorType === 'athlete' 
                          ? 'bg-blue-100 text-blue-600' 
                          : 'bg-green-100 text-green-600'
                      }`}>
                        {post.authorType}
                      </span>
                      <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs font-medium">
                        {post.sport}
                      </span>
                      {post.trending && (
                        <span className="text-red-500 text-sm">🔥 Trending</span>
                      )}
                    </div>
                    <p className="text-gray-500 text-sm">{post.timestamp}</p>
                  </div>
                </div>
              </div>
              
              {/* Post Content */}
              <div className="p-6">
                <p className="text-gray-800 mb-4 leading-relaxed">{post.content}</p>
                
                {post.image && (
                  <div className="mb-4 rounded-xl overflow-hidden">
                    <div className="bg-gradient-to-r from-orange-100 to-green-100 h-48 flex items-center justify-center">
                      <Camera className="w-16 h-16 text-gray-400" />
                      <span className="ml-4 text-gray-500">Training Video/Image</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Post Actions */}
              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <motion.button 
                      className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ThumbsUp className="w-5 h-5" />
                      <span className="font-medium">{post.likes}</span>
                    </motion.button>
                    
                    <motion.button 
                      className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="font-medium">{post.comments}</span>
                    </motion.button>
                    
                    <motion.button 
                      className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Share2 className="w-5 h-5" />
                      <span className="font-medium">{post.shares}</span>
                    </motion.button>
                  </div>
                  
                  <motion.button 
                    className="text-gray-600 hover:text-orange-500 transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Award className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No posts found for the selected filters.</p>
          </div>
        )}
        
        {/* Create Post Button */}
        <motion.button 
          className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-orange-500 to-green-500 text-white rounded-full shadow-lg flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <PlusCircle className="w-8 h-8" />
        </motion.button>
      </div>
    </section>
  );
};

const ImpactCards = () => {
  const impacts = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Social Impact",
      description: "Democratizing access to sports opportunities across rural and urban India. Breaking barriers for underprivileged athletes.",
      stats: "10,000+ athletes from rural areas",
      color: "from-red-400 to-pink-600",
      details: ["Equal opportunity access", "Rural talent discovery", "Gender equality in sports"]
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Environmental Impact",
      description: "Reducing carbon footprint through AI-powered remote assessments, minimizing travel for talent scouting.",
      stats: "60% reduction in scout travel",
      color: "from-green-400 to-emerald-600",
      details: ["Remote video analysis", "Digital-first approach", "Sustainable scouting methods"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Economic Impact",
      description: "Creating livelihood opportunities for athletes, coaches, and sports professionals across India.",
      stats: "₹5.2 Crore in scholarships distributed",
      color: "from-blue-400 to-indigo-600",
      details: ["Direct financial support", "Career opportunities", "Sports ecosystem growth"]
    }
  ];
  
  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 to-green-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Impact on Indian Sports</h2>
          <p className="text-xl text-gray-600">Creating positive change across multiple dimensions</p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {impacts.map((impact, index) => (
            <motion.div 
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${impact.color} rounded-2xl flex items-center justify-center text-white mb-6 mx-auto`}>
                {impact.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">{impact.title}</h3>
              <p className="text-gray-600 mb-6 text-center leading-relaxed">{impact.description}</p>
              
              <div className={`bg-gradient-to-r ${impact.color} p-4 rounded-xl text-center mb-4`}>
                <span className="text-white font-bold text-lg">{impact.stats}</span>
              </div>
              
              <div className="space-y-2">
                {impact.details.map((detail, idx) => (
                  <div key={idx} className="flex items-center text-sm text-gray-600">
                    <Star className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const AccordionFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  
  const faqs = [
    {
      question: "How does AI analyze Indian sports like Kabaddi and Kho Kho?",
      answer: "Our AI system uses MediaPipe Pose Landmarker and TensorFlow MoveNet to analyze body movements, tracking 45+ key points in real-time. For Kabaddi, it evaluates raiding techniques, defensive stances, and breath control. For Kho Kho, it analyzes running patterns, turning techniques, and chasing strategies."
    },
    {
      question: "What are the challenges in traditional sports scouting in India?",
      answer: "Traditional scouting faces geographic limitations across India's vast territory, regional bias, language barriers, lack of standardized evaluation criteria, high travel costs, and limited reach to rural areas where much talent exists undiscovered."
    },
    {
      question: "How do we ensure cultural sensitivity in AI analysis?",
      answer: "Our AI models are trained on diverse datasets representing different Indian body types, playing styles, and regional variations. We work with traditional coaches and incorporate indigenous knowledge into our evaluation criteria."
    },
    {
      question: "What is the Khelo India integration?",
      answer: "We follow Khelo India's talent identification protocols and work closely with SAI (Sports Authority of India) guidelines. Our platform feeds into the national talent pipeline and supports government initiatives for sports development."
    },
    {
      question: "How accurate is the AI performance analysis?",
      answer: "Our system achieves 95%+ accuracy in pose detection and movement analysis using Google's MediaPipe technology. The analysis is validated by certified coaches and sports scientists specializing in Indian sports."
    }
  ];
  
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Challenges & AI Solutions</h2>
          <p className="text-xl text-gray-600">Addressing key challenges in Indian sports talent identification</p>
        </motion.div>
        
        <motion.div 
          className="space-y-4"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm"
              variants={fadeInUp}
            >
              <motion.button
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                whileHover={{ x: 5 }}
              >
                <span className="text-lg font-semibold text-gray-800">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-6 h-6 text-gray-500" />
                </motion.div>
              </motion.button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const References = () => {
  const references = [
    {
      title: "MediaPipe Pose Landmarker - Real-time Pose Detection",
      authors: "Google AI Edge Team",
      journal: "Google AI for Developers",
      year: "2024",
      link: "https://developers.google.com/mediapipe/solutions/vision/pose_landmarker",
      type: "Technical Documentation",
      description: "Real-time pose estimation and landmark detection for sports analysis"
    },
    {
      title: "TensorFlow MoveNet - Lightning Fast Pose Detection",
      authors: "TensorFlow Team",
      journal: "TensorFlow Hub & Blog",
      year: "2024",
      link: "https://www.tensorflow.org/hub/tutorials/movenet",
      type: "Tutorial & Implementation",
      description: "Optimized pose detection model for performance analysis"
    },
    {
      title: "AI/ML in Sports Performance: Systematic Review",
      authors: "Reis, P., Silva, A., & Santos, R.",
      journal: "PubMed Central (PMC)",
      year: "2024",
      link: "#",
      type: "Research Paper",
      description: "Comprehensive review of artificial intelligence applications in sports"
    },
    {
      title: "Khelo India - Talent Identification Protocols",
      authors: "Sports Authority of India (SAI)",
      journal: "Official Government Document",
      year: "2024",
      link: "https://kheloindia.gov.in",
      type: "Official Guidelines",
      description: "National framework for sports talent identification and development"
    },
    {
      title: "HomeCourt & NBA Global Scout - Industry Precedent",
      authors: "HomeCourt Team",
      journal: "Product Documentation",
      year: "2024",
      link: "https://www.homecourt.ai",
      type: "Industry Case Study",
      description: "AI-powered basketball training and scouting application"
    },
    {
      title: "TensorFlow Lite On-Device Pose Analysis",
      authors: "TensorFlow Mobile Team",
      journal: "TensorFlow Blog",
      year: "2024",
      link: "https://blog.tensorflow.org",
      type: "Technical Article",
      description: "Implementing efficient on-device pose detection for mobile applications"
    }
  ];
  
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Technical References & Research</h2>
          <p className="text-xl text-gray-600">Scientific foundation and authoritative sources backing our AI platform</p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          {references.map((ref, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-start justify-between mb-4">
                <Book className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full font-medium">
                  {ref.type}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-3 leading-tight">{ref.title}</h3>
              
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">{ref.description}</p>
              
              <div className="space-y-2 mb-4">
                <p className="text-sm text-gray-600">
                  <strong>Source:</strong> {ref.authors}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Published:</strong> {ref.journal}, {ref.year}
                </p>
              </div>
              
              <motion.a 
                href={ref.link}
                className="flex items-center text-orange-600 font-semibold text-sm hover:text-orange-800 transition-colors"
                whileHover={{ x: 5 }}
                target="_blank"
                rel="noopener noreferrer"
              >
                Access Resource
                <ExternalLink className="w-4 h-4 ml-1" />
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-gray-600 mb-6">
            Our platform is built on cutting-edge AI research and follows international standards
          </p>
          <motion.button 
            className="bg-gradient-to-r from-orange-600 to-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Complete Bibliography
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full flex items-center justify-center">
                <Trophy className="h-5 w-5 text-blue-600" />
              </div>
              <span className="text-2xl font-bold">भारतीय खेल टैलेंट</span>
            </div>
            <p className="text-gray-400 mb-4">
              Revolutionizing Indian sports talent identification through artificial intelligence and traditional wisdom.
            </p>
            <p className="text-sm text-gray-500">
              🇮🇳 Made in India • For Indian Sports
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Indian Sports</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Kabaddi Analysis</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Wrestling Assessment</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kho Kho Tracking</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Football Scouting</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Badminton Analysis</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">AI Research</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Khelo India Integration</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Coach Training</a></li>
              <li><a href="#" className="hover:text-white transition-colors">State Programs</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Feedback</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 भारतीय खेल टैलेंट AI. All rights reserved. Empowering Indian sports through technology.</p>
          <p className="mt-2 text-sm">Supporting athletes from Kashmir to Kanyakumari 🏃‍♂️🏸🤼‍♀️⚽🏃‍♀️</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);
  
  const renderCurrentPage = () => {
    switch(currentPage) {
      case 'home':
        return (
          <>
            <Hero />
            <ImpactCards />
            <AccordionFAQ />
            <References />
          </>
        );
      case 'dashboard':
        return <Dashboard />;
      case 'athletes':
        return <AthleteSearchTable />;
      case 'social':
        return <SocialFeed />;
      case 'profile':
        return user ? <AthleteProfile user={user} /> : <Hero />;
      default:
        return <Hero />;
    }
  };
  
  return (
    <AppProvider>
      <div className="min-h-screen bg-white">
        <Header 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          user={user}
          setUser={setUser}
        />
        {renderCurrentPage()}
        <Footer />
      </div>
    </AppProvider>
  );
};

export default App;
