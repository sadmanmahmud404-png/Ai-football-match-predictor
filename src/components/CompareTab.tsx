import React, { useState, useEffect } from 'react';
import { Player } from '../types';
import { PLAYERS_DATA } from '../data';
import { Search, Sparkles, User, Award, Percent, Flame, Trophy, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function CompareTab() {
  const [player1, setPlayer1] = useState<Player>(PLAYERS_DATA[0]);
  const [player2, setPlayer2] = useState<Player>(PLAYERS_DATA[4]); // Bukayo Saka

  // Dropdown list searches
  const [search1, setSearch1] = useState('');
  const [search2, setSearch2] = useState('');
  const [showDrop1, setShowDrop1] = useState(false);
  const [showDrop2, setShowDrop2] = useState(false);

  const filtered1 = PLAYERS_DATA.filter(p => p.name.toLowerCase().includes(search1.toLowerCase()));
  const filtered2 = PLAYERS_DATA.filter(p => p.name.toLowerCase().includes(search2.toLowerCase()));

  // Compare stats helper to find who wins the stat
  const isBetter = (val1: number, val2: number, category: string) => {
    // If it's a card stat, lower is better. Otherwise higher is better.
    if (category.toLowerCase().includes('card')) {
      return val1 < val2;
    }
    return val1 > val2;
  };

  return (
    <div className="space-y-6">
      {/* Tab Header */}
      <div className="bg-[#0d0d0d] border border-white/5 rounded-2xl p-5 md:p-6 shadow-2xl">
        <h2 className="text-xl md:text-2xl font-display font-bold text-white">
          Player Comparison Lab
        </h2>
        <p className="text-sm text-gray-400 mt-1 max-w-2xl">
          Side-by-side visual analysis of core performance attributes. The system highlights the dominant metrics and calculates real-world efficiency ratios.
        </p>
      </div>

      {/* Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#0d0d0d] p-6 rounded-2xl border border-white/5 shadow-2xl">
        
        {/* Player 1 Dropdown */}
        <div className="relative">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block uppercase">Select Player One</label>
          <div className="relative">
            <button
              onClick={() => { setShowDrop1(!showDrop1); setShowDrop2(false); }}
              className="w-full flex items-center justify-between bg-white/5 px-4 py-3 border border-white/10 rounded-xl text-left hover:bg-white/10 transition text-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 border border-blue-500/25 flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <span className="font-semibold block text-sm">{player1.name}</span>
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wide">{player1.teamName} • {player1.position}</span>
                </div>
              </div>
              <Search className="w-4 h-4 text-gray-500" />
            </button>

            {showDrop1 && (
              <div className="absolute z-35 mt-2 w-full bg-[#0d0d0d] border border-white/10 rounded-xl shadow-2xl max-h-60 overflow-y-auto backdrop-blur-lg">
                <div className="p-2 border-b border-white/10 sticky top-0 bg-[#0d0d0d]">
                  <input
                    type="text"
                    placeholder="Search player..."
                    value={search1}
                    onChange={(e) => setSearch1(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-gray-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="p-1">
                  {filtered1.map((p) => (
                    <button
                      key={`p1-${p.id}`}
                      onClick={() => {
                        setPlayer1(p);
                        setShowDrop1(false);
                        setSearch1('');
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition ${
                        player1.id === p.id ? 'bg-blue-600/20 text-blue-400 font-bold' : 'text-gray-300 hover:bg-white/5'
                      }`}
                    >
                      <span>{p.name}</span>
                      <span className="text-[9px] text-gray-500">{p.teamName}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Player 2 Dropdown */}
        <div className="relative">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block uppercase">Select Player Two</label>
          <div className="relative">
            <button
              onClick={() => { setShowDrop2(!showDrop2); setShowDrop1(false); }}
              className="w-full flex items-center justify-between bg-white/5 px-4 py-3 border border-white/10 rounded-xl text-left hover:bg-white/10 transition text-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-blue-900/30 border border-blue-900/25 flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <span className="font-semibold block text-sm">{player2.name}</span>
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wide">{player2.teamName} • {player2.position}</span>
                </div>
              </div>
              <Search className="w-4 h-4 text-gray-500" />
            </button>

            {showDrop2 && (
              <div className="absolute z-35 mt-2 w-full bg-[#0d0d0d] border border-white/10 rounded-xl shadow-2xl max-h-60 overflow-y-auto backdrop-blur-lg">
                <div className="p-2 border-b border-white/10 sticky top-0 bg-[#0d0d0d]">
                  <input
                    type="text"
                    placeholder="Search player..."
                    value={search2}
                    onChange={(e) => setSearch2(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-gray-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="p-1">
                  {filtered2.map((p) => (
                    <button
                      key={`p2-${p.id}`}
                      onClick={() => {
                        setPlayer2(p);
                        setShowDrop2(false);
                        setSearch2('');
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition ${
                        player2.id === p.id ? 'bg-blue-600/20 text-blue-400 font-bold' : 'text-gray-300 hover:bg-white/5'
                      }`}
                    >
                      <span>{p.name}</span>
                      <span className="text-[9px] text-gray-500">{p.teamName}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {samePlayerWarning(player1, player2) && (
        <div className="bg-white/5 border border-white/5 p-4.5 rounded-xl text-gray-400 text-xs flex items-center space-x-2">
          <span>Comparing the same player is a great way to view individual spec thresholds. Feel free to swap one to compare.</span>
        </div>
      )}

      {/* Main Stats Comparison Graphic Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Player 1 Card Profile */}
        <div className="bg-[#0d0d0d] border border-white/5 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-2xl">
          <div className="space-y-3">
            <div className="h-1 bg-blue-600 rounded-full" />
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs bg-white/5 font-mono text-blue-400 px-2.5 py-1 rounded-full border border-white/5 font-medium">
                  {player1.position}
                </span>
                <h3 className="text-xl font-display font-bold text-white mt-3.5 leading-snug">{player1.name}</h3>
                <p className="text-sm font-mono tracking-wide text-gray-400 mt-1">{player1.teamName}</p>
              </div>
              <Award className="w-10 h-10 text-blue-500/15" />
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
            <div className="bg-[#050505] p-3 rounded-xl border border-white/5">
              <span className="text-[10px] text-gray-500 block font-mono uppercase tracking-widest">Match Rating</span>
              <span className="text-2xl font-bold font-display text-blue-500 mt-0.5 block">{player1.rating.toFixed(2)}</span>
            </div>
            <div className="bg-[#050505] p-3 rounded-xl border border-white/5">
              <span className="text-[10px] text-gray-500 block font-mono uppercase tracking-widest">Goals & Assists</span>
              <span className="text-2xl font-bold font-display text-white mt-0.5 block">{player1.goals + player1.assists}</span>
            </div>
          </div>
        </div>

        {/* Stats Central Progress comparisons */}
        <div className="bg-[#0d0d0d] border border-white/5 p-6 rounded-2xl lg:col-span-1 space-y-5 shadow-2xl">
          <h4 className="text-xs font-mono tracking-widest text-gray-400 uppercase font-medium flex items-center space-x-2">
            <Flame className="text-blue-500 w-4 h-4" />
            <span>Attack & General Stats</span>
          </h4>

          <div className="space-y-4 pt-1">
            
            {/* Goals Comparison */}
            <div>
              <div className="flex justify-between text-xs font-mono font-medium mb-1">
                <span className={player1.goals > player2.goals ? "text-blue-400 font-bold" : "text-gray-400"}>
                  {player1.goals} G
                </span>
                <span className="text-gray-500 text-[10px] uppercase">Goals</span>
                <span className={player2.goals > player1.goals ? "text-blue-400 font-bold" : "text-gray-400"}>
                  {player2.goals} G
                </span>
              </div>
              <div className="h-2 bg-[#050505] rounded-full flex overflow-hidden border border-white/5">
                <div style={{ width: `${(player1.goals / (player1.goals + player2.goals || 1)) * 100}%` }} className="bg-blue-600" />
                <div className="flex-grow bg-[#050505]" />
                <div style={{ width: `${(player2.goals / (player1.goals + player2.goals || 1)) * 100}%` }} className="bg-blue-900" />
              </div>
            </div>

            {/* Assists Comparison */}
            <div>
              <div className="flex justify-between text-xs font-mono font-medium mb-1">
                <span className={player1.assists > player2.assists ? "text-blue-400 font-bold" : "text-gray-400"}>
                  {player1.assists} A
                </span>
                <span className="text-gray-500 text-[10px] uppercase">Assists</span>
                <span className={player2.assists > player1.assists ? "text-blue-400 font-bold" : "text-gray-400"}>
                  {player2.assists} A
                </span>
              </div>
              <div className="h-2 bg-[#050505] rounded-full flex overflow-hidden border border-white/5">
                <div style={{ width: `${(player1.assists / (player1.assists + player2.assists || 1)) * 100}%` }} className="bg-blue-600" />
                <div className="flex-grow bg-[#050505]" />
                <div style={{ width: `${(player2.assists / (player1.assists + player2.assists || 1)) * 100}%` }} className="bg-blue-900" />
              </div>
            </div>

            {/* xG Comparison */}
            <div>
              <div className="flex justify-between text-xs font-mono font-medium mb-1">
                <span className={player1.xG > player2.xG ? "text-blue-400 font-bold" : "text-gray-400"}>
                  {player1.xG.toFixed(1)} xG
                </span>
                <span className="text-gray-500 text-[10px] uppercase">Expected Goals</span>
                <span className={player2.xG > player1.xG ? "text-blue-400 font-bold" : "text-gray-400"}>
                  {player2.xG.toFixed(1)} xG
                </span>
              </div>
              <div className="h-2 bg-[#050505] rounded-full flex overflow-hidden border border-white/5">
                <div style={{ width: `${(player1.xG / (player1.xG + player2.xG || 1)) * 100}%` }} className="bg-blue-600" />
                <div className="flex-grow bg-[#050505]" />
                <div style={{ width: `${(player2.xG / (player1.xG + player2.xG || 1)) * 100}%` }} className="bg-blue-900" />
              </div>
            </div>

            {/* Shots */}
            <div>
              <div className="flex justify-between text-xs font-mono font-medium mb-1">
                <span className={player1.shots > player2.shots ? "text-blue-400 font-bold" : "text-gray-400"}>
                  {player1.shots} S
                </span>
                <span className="text-gray-500 text-[10px] uppercase">Shots</span>
                <span className={player2.shots > player1.shots ? "text-blue-400 font-bold" : "text-gray-400"}>
                  {player2.shots} S
                </span>
              </div>
              <div className="h-2 bg-[#050505] rounded-full flex overflow-hidden border border-white/5">
                <div style={{ width: `${(player1.shots / (player1.shots + player2.shots || 1)) * 100}%` }} className="bg-blue-600" />
                <div className="flex-grow bg-[#050505]" />
                <div style={{ width: `${(player2.shots / (player1.shots + player2.shots || 1)) * 100}%` }} className="bg-blue-900" />
              </div>
            </div>

          </div>
        </div>

        {/* Player 2 Card Profile */}
        <div className="bg-[#0d0d0d] border border-white/5 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-2xl">
          <div className="space-y-3">
            <div className="h-1 bg-blue-900 rounded-full" />
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs bg-white/5 font-mono text-blue-400 px-2.5 py-1 rounded-full border border-white/5 font-medium">
                  {player2.position}
                </span>
                <h3 className="text-xl font-display font-bold text-white mt-3.5 leading-snug">{player2.name}</h3>
                <p className="text-sm font-mono tracking-wide text-gray-400 mt-1">{player2.teamName}</p>
              </div>
              <Award className="w-10 h-10 text-blue-500/15" />
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
            <div className="bg-[#050505] p-3 rounded-xl border border-white/5">
              <span className="text-[10px] text-gray-500 block font-mono uppercase tracking-widest">Match Rating</span>
              <span className="text-2xl font-bold font-display text-blue-500 mt-0.5 block">{player2.rating.toFixed(2)}</span>
            </div>
            <div className="bg-[#050505] p-3 rounded-xl border border-white/5">
              <span className="text-[10px] text-gray-500 block font-mono uppercase tracking-widest">Goals & Assists</span>
              <span className="text-2xl font-bold font-display text-white mt-0.5 block">{player2.goals + player2.assists}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Passing & Efficiency specifications comparisons list matrix */}
      <div className="bg-[#0d0d0d] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-white/5 bg-white/5 flex items-center space-x-2">
          <Percent className="w-4 h-4 text-blue-500" />
          <h4 className="font-display font-bold text-sm text-gray-200">Efficiency & Discipline Matrix</h4>
        </div>

        <div className="divide-y divide-white/5">
          {/* Rating */}
          <div className="px-6 py-4 grid grid-cols-12 gap-2 text-center text-xs md:text-sm items-center hover:bg-white/[0.02] transition-colors">
            <div className="col-span-4 text-left">
              <span className={`font-mono text-base ${isBetter(player1.rating, player2.rating, 'rating') ? 'text-blue-400 font-semibold' : 'text-gray-400'}`}>
                {player1.rating.toFixed(2)}
              </span>
            </div>
            <div className="col-span-4 text-gray-500 uppercase tracking-widest text-[9px] font-mono">
              Match Rating
            </div>
            <div className="col-span-4 text-right">
              <span className={`font-mono text-base ${isBetter(player2.rating, player1.rating, 'rating') ? 'text-blue-400 font-semibold' : 'text-gray-400'}`}>
                {player2.rating.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Pass accuracy */}
          <div className="px-6 py-4 grid grid-cols-12 gap-2 text-center text-xs md:text-sm items-center hover:bg-white/[0.02] transition-colors">
            <div className="col-span-4 text-left">
              <span className={`font-mono text-base ${isBetter(player1.passAccuracy, player2.passAccuracy, 'pass') ? 'text-blue-400 font-semibold' : 'text-gray-400'}`}>
                {player1.passAccuracy}%
              </span>
            </div>
            <div className="col-span-4 text-gray-500 uppercase tracking-widest text-[9px] font-mono">
              Pass Accuracy
            </div>
            <div className="col-span-4 text-right">
              <span className={`font-mono text-base ${isBetter(player2.passAccuracy, player1.passAccuracy, 'pass') ? 'text-blue-400 font-semibold' : 'text-gray-400'}`}>
                {player2.passAccuracy}%
              </span>
            </div>
          </div>

          {/* Minutes played */}
          <div className="px-6 py-4 grid grid-cols-12 gap-2 text-center text-xs md:text-sm items-center hover:bg-white/[0.02] transition-colors">
            <div className="col-span-4 text-left">
              <span className={`font-mono text-slate-300 ${isBetter(player1.minutesPlayed, player2.minutesPlayed, 'minutes') ? 'text-blue-400 font-semibold' : 'text-slate-300'}`}>
                {player1.minutesPlayed} mins
              </span>
            </div>
            <div className="col-span-4 text-gray-500 uppercase tracking-widest text-[9px] font-mono">
              Minutes Played
            </div>
            <div className="col-span-4 text-right">
              <span className={`font-mono text-slate-300 ${isBetter(player2.minutesPlayed, player1.minutesPlayed, 'minutes') ? 'text-blue-400 font-semibold' : 'text-slate-300'}`}>
                {player2.minutesPlayed} mins
              </span>
            </div>
          </div>

          {/* Yellow Cards */}
          <div className="px-6 py-4 grid grid-cols-12 gap-2 text-center text-xs md:text-sm items-center hover:bg-white/[0.02] transition-colors">
            <div className="col-span-4 text-left">
              <span className={`font-mono text-slate-300 ${isBetter(player1.yellowCards, player2.yellowCards, 'cards') ? 'text-blue-400 font-semibold' : 'text-slate-300'}`}>
                {player1.yellowCards}
              </span>
            </div>
            <div className="col-span-4 text-gray-500 uppercase tracking-widest text-[9px] font-mono">
              Yellow Cards
            </div>
            <div className="col-span-4 text-right">
              <span className={`font-mono text-slate-300 ${isBetter(player2.yellowCards, player1.yellowCards, 'cards') ? 'text-blue-400 font-semibold' : 'text-slate-300'}`}>
                {player2.yellowCards}
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

function samePlayerWarning(p1: Player, p2: Player): boolean {
  return p1.id === p2.id;
}
