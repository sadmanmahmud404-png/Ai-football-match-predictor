import React, { useState } from 'react';
import { Swords, BarChart3, MessageSquare, Sparkles, Trophy, ShieldAlert, CheckCircle } from 'lucide-react';
import PredictionsTab from './components/PredictionsTab';
import CompareTab from './components/CompareTab';
import ChatTab from './components/ChatTab';
import FantasyTab from './components/FantasyTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<'predict' | 'compare' | 'chat' | 'fantasy'>('predict');

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 flex flex-col font-sans selection:bg-blue-600/30 selection:text-blue-200 relative">
      {/* Decorative Pitch Line Backgrounds */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-radial-gradient from-blue-950/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[300px] border border-white/5 rounded-full pointer-events-none" />

      {/* Main Navigation Header */}
      <header className="border-b border-white/5 bg-[#0a0a0a] backdrop-blur-md sticky top-0 z-40 shadow-xl relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Headline */}
          <div className="flex items-center space-x-3.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-900/20">
              <Swords className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-base md:text-lg text-white leading-tight tracking-tight">
                PREDICT.AI<span className="text-blue-500">FOOTBALL</span>
              </h1>
              <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest leading-none mt-1">Pitch Analysis & Scouting Suite</p>
            </div>
          </div>

          {/* Connected Status Badge formatted like Elegant Dark Template */}
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">API Connected</span>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-8 z-10 relative">
        
        {/* Navigation Tabs Bar */}
        <div className="flex overflow-x-auto gap-2 bg-[#0d0d0d] border border-white/5 p-1.5 rounded-2xl shadow-2xl no-scrollbar scrollbar-none">
          
          <button
            onClick={() => setActiveTab('predict')}
            className={`flex items-center space-x-2 px-4 py-3 rounded-xl text-xs md:text-sm font-medium transition duration-150 cursor-pointer ${
              activeTab === 'predict'
                ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-900/20 border border-blue-500/25'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>Predictor</span>
          </button>

          <button
            onClick={() => setActiveTab('compare')}
            className={`flex items-center space-x-2 px-4 py-3 rounded-xl text-xs md:text-sm font-medium transition duration-150 cursor-pointer ${
              activeTab === 'compare'
                ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-900/20 border border-blue-500/25'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Compare Players</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center space-x-2 px-4 py-3 rounded-xl text-xs md:text-sm font-medium transition duration-150 cursor-pointer ${
              activeTab === 'chat'
                ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-900/20 border border-blue-500/25'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Grounding Coach Chat</span>
          </button>

          <button
            onClick={() => setActiveTab('fantasy')}
            className={`flex items-center space-x-2 px-4 py-3 rounded-xl text-xs md:text-sm font-medium transition duration-150 cursor-pointer ${
              activeTab === 'fantasy'
                ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-900/20 border border-blue-500/25'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Scout & Fantasy Planner</span>
          </button>

        </div>

        {/* Tab Content Renderer & Switchboard */}
        <div className="pb-12 min-h-[400px]">
          {activeTab === 'predict' && <PredictionsTab />}
          {activeTab === 'compare' && <CompareTab />}
          {activeTab === 'chat' && <ChatTab />}
          {activeTab === 'fantasy' && <FantasyTab />}
        </div>

      </main>

      {/* High-class Minimal Footer */}
      <footer className="border-t border-white/5 py-6 bg-[#0a0a0a] relative z-10 text-center">
        <p className="text-xs text-gray-500 leading-relaxed font-sans">
          © {new Date().getFullYear()} PREDICT.AI FOOTBALL. Projections computed by statistical decision models & Google Gemini.
        </p>
      </footer>
    </div>
  );
}
