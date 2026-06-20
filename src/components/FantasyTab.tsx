import React, { useState } from 'react';
import { Player } from '../types';
import { PLAYERS_DATA } from '../data';
import { BadgeAlert, Sparkles, UserPlus, Trash, RefreshCw, Trophy, ShieldAlert, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function FantasyTab() {
  const [squad, setSquad] = useState<Player[]>([
    PLAYERS_DATA[0], // Haaland
    PLAYERS_DATA[1], // De Bruyne
    PLAYERS_DATA[4], // Saka
    PLAYERS_DATA[8]  // Salah
  ]);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filter out players already added
  const availablePlayers = PLAYERS_DATA.filter(p => !squad.some(s => s.id === p.id));

  const handleAddPlayer = (playerId: string) => {
    const player = PLAYERS_DATA.find(p => p.id === playerId);
    if (player && squad.length < 8) {
      setSquad(prev => [...prev, player]);
      setSuggestion(null);
    }
  };

  const handleRemovePlayer = (id: string) => {
    setSquad(prev => prev.filter(p => p.id !== id));
    setSuggestion(null);
  };

  const handleOptimize = async () => {
    if (squad.length === 0) {
      setError("Please add at least one player to your fantasy roster first!");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/fantasy/suggest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ squad: squad.map(p => p.id) })
      });

      if (!res.ok) {
        throw new Error("API rate limits or backend timeout. Please retry.");
      }

      const data = await res.json();
      if (data.success && data.advice) {
        setSuggestion(data.advice);
      } else {
        throw new Error(data.error || "Failed to retrieve scouting advice");
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Communication failure while drafting tactical recommendations.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro */}
      <div className="bg-[#0d0d0d] border border-white/5 rounded-2xl p-5 md:p-6 shadow-2xl">
        <h2 className="text-xl md:text-2xl font-display font-bold text-white">
          Scout & Fantasy Roster Optimizer
        </h2>
        <p className="text-sm text-gray-400 mt-1 max-w-2xl">
          Build your custom fantasy lineup up to 8 core star players. Then, Gaffer's intelligence layer analyzes stats to recommend starting formations, captain roles, and priority transfer targets.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Current Squad Pane */}
        <div className="lg:col-span-7 bg-[#0d0d0d] border border-white/5 rounded-2xl p-5 md:p-6 space-y-4 shadow-2xl">
          <div className="flex justify-between items-center pb-2 border-b border-white/5">
            <h3 className="font-display font-bold text-white text-base">Your Fantasy Squad ({squad.length}/8 stars)</h3>
            <span className="text-[10px] font-mono font-semibold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/25">
              Active Squad
            </span>
          </div>

          {squad.length === 0 ? (
            <div className="py-12 text-center text-gray-500 bg-white/5 rounded-xl border border-dashed border-white/10">
              <Star className="w-8 h-8 text-gray-600 mx-auto mb-2.5" />
              <p className="text-sm">Roster is empty. Choose stars from the selection list on the right!</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {squad.map((p) => (
                <div
                  key={`squad-${p.id}`}
                  className="bg-white/5 p-3.5 rounded-xl border border-white/5 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-[#050505] border border-white/10 flex items-center justify-center font-bold text-blue-450 text-xs font-mono">
                      {p.rating.toFixed(1)}
                    </div>
                    <div>
                      <span className="font-semibold text-gray-200 block text-xs md:text-sm">{p.name}</span>
                      <span className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">
                        {p.teamName} • {p.position} • {p.goals} Goals
                      </span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleRemovePlayer(p.id)}
                    title="Remove Player"
                    className="p-2 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition cursor-pointer"
                  >
                    <Trash className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {squad.length > 0 && (
            <button
              onClick={handleOptimize}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center space-x-2 text-xs md:text-sm shadow-lg font-display cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Drafting Optimization Briefing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4.5 h-4.5" />
                  <span>Generate AI FPL Strategy</span>
                </>
              )}
            </button>
          )}

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 p-4 rounded-xl flex items-start space-x-2.5 text-xs">
              <BadgeAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Available Pool / Player Scout List */}
        <div className="lg:col-span-5 bg-[#0d0d0d] border border-white/5 rounded-2xl p-5 md:p-6 flex flex-col h-[520px] shadow-2xl">
          <div className="pb-3 border-b border-white/5 mb-3 flex items-center justify-between">
            <h3 className="font-display font-bold text-white text-base">Select Star Players</h3>
            <span className="text-[10px] text-gray-400 font-mono">POOL: {availablePlayers.length}</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {availablePlayers.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-10 italic">All stars added to squad roster!</p>
            ) : (
              availablePlayers.map((p) => (
                <div
                  key={`avail-${p.id}`}
                  className="bg-white/5 px-3.5 py-2.5 rounded-xl border border-white/5 flex items-center justify-between hover:border-white/10 transition"
                >
                  <div>
                    <span className="font-medium text-gray-200 block text-xs">{p.name}</span>
                    <span className="text-[10px] text-gray-500 font-mono uppercase">
                      {p.teamName} • {p.position}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAddPlayer(p.id)}
                    disabled={squad.length >= 8}
                    className="flex items-center space-x-1 py-1.5 px-3 bg-blue-550/10 hover:bg-blue-600/20 border border-blue-500/30 rounded-lg text-[10px] text-blue-400 font-mono uppercase tracking-wider font-bold transition disabled:opacity-30 cursor-pointer"
                  >
                    <UserPlus className="w-3 h-3" />
                    <span>Add</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Suggestion / AI output report */}
      {suggestion && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-blue-500/20 rounded-2xl p-6 md:p-7 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Trophy className="w-32 h-32 text-blue-500" />
          </div>
          
          <div className="flex items-center space-x-2.5 mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <h4 className="font-display font-semibold uppercase tracking-wider text-sm text-blue-400">Gemini FPL Strategy Insights</h4>
          </div>

          <div className="text-sm font-sans text-gray-300 leading-relaxed space-y-3 whitespace-pre-wrap">
            {suggestion}
          </div>
        </motion.div>
      )}

    </div>
  );
}
