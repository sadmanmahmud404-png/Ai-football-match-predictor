import React, { useState, useEffect } from 'react';
import { Team, MatchPrediction } from '../types';
import { PREMIER_LEAGUE_TEAMS } from '../data';
import { Search, Sparkles, Swords, Trophy, Activity, AlertCircle, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

export default function PredictionsTab() {
  const [homeTeam, setHomeTeam] = useState<Team>(PREMIER_LEAGUE_TEAMS[0]);
  const [awayTeam, setAwayTeam] = useState<Team>(PREMIER_LEAGUE_TEAMS[1]);
  const [prediction, setPrediction] = useState<MatchPrediction | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Search filter states
  const [homeSearch, setHomeSearch] = useState('');
  const [awaySearch, setAwaySearch] = useState('');
  const [showHomeDrop, setShowHomeDrop] = useState(false);
  const [showAwayDrop, setShowAwayDrop] = useState(false);

  // Filtered teams lists
  const filteredHomeTeams = PREMIER_LEAGUE_TEAMS.filter(t => 
    t.name.toLowerCase().includes(homeSearch.toLowerCase()) || 
    t.shortName.toLowerCase().includes(homeSearch.toLowerCase())
  );

  const filteredAwayTeams = PREMIER_LEAGUE_TEAMS.filter(t => 
    t.name.toLowerCase().includes(awaySearch.toLowerCase()) || 
    t.shortName.toLowerCase().includes(awaySearch.toLowerCase())
  );

  // Perform prediction fetch
  const handleAnalyze = async (homeId: string, awayId: string) => {
    if (homeId === awayId) {
      setError("A team cannot play against itself! Please select two distinct teams.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const response = await fetch(`/api/predict?home=${homeId}&away=${awayId}`);
      if (!response.ok) {
        throw new Error(`API rate limit hit or model error. Status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setPrediction(data.prediction);
      } else {
        throw new Error(data.error || "Prediction request unsuccessful.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Failed to establish communication with analysis server. Please check your internet or try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleAnalyze(homeTeam.id, awayTeam.id);
  }, [homeTeam, awayTeam]);

  // Utility to get form color bg class
  const getFormClass = (outcome: string) => {
    if (outcome === 'W') return 'w-6 h-6 rounded bg-green-500 text-[10px] font-bold flex items-center justify-center text-white';
    if (outcome === 'D') return 'w-6 h-6 rounded bg-gray-600 text-[10px] font-bold flex items-center justify-center text-white';
    return 'w-6 h-6 rounded bg-red-500 text-[10px] font-bold flex items-center justify-center text-white';
  };

  const handleSwap = () => {
    const temp = homeTeam;
    setHomeTeam(awayTeam);
    setAwayTeam(temp);
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-[#0d0d0d] border border-white/5 rounded-2xl p-5 md:p-6 shadow-2xl">
        <h2 className="text-xl md:text-2xl font-display font-bold text-white">
          Match Predictor Central
        </h2>
        <p className="text-sm text-gray-400 mt-1 max-w-2xl">
          Pick any two Premier League contenders below. The deep statistical decision engine computes the win likelihood percentages, and Google Gemini compiles elite tactical commentaries.
        </p>
      </div>

      {/* Selectors Panel */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-[#0d0d0d] p-6 rounded-2xl border border-white/5 shadow-2xl">
        
        {/* Home Team Selector */}
        <div className="md:col-span-5 relative">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block uppercase">Home Team</label>
          <div className="relative">
            <button
              onClick={() => { setShowHomeDrop(!showHomeDrop); setShowAwayDrop(false); }}
              className="w-full flex items-center justify-between bg-white/5 px-4 py-3 border border-white/10 rounded-xl text-left hover:bg-white/10 transition focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <div className="flex items-center space-x-3">
                <img src={homeTeam.crest} alt={homeTeam.name} className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
                <span className="font-medium text-gray-200">{homeTeam.name}</span>
              </div>
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </button>

            {showHomeDrop && (
              <div className="absolute z-35 mt-2 w-full bg-[#0d0d0d] border border-white/10 rounded-xl shadow-2xl max-h-60 overflow-y-auto backdrop-blur-lg">
                <div className="p-2 border-b border-white/10 sticky top-0 bg-[#0d0d0d]">
                  <input
                    type="text"
                    placeholder="Search home club..."
                    value={homeSearch}
                    onChange={(e) => setHomeSearch(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-gray-200 focus:outline-none"
                  />
                </div>
                <div className="p-1">
                  {filteredHomeTeams.map((club) => (
                    <button
                      key={`home-${club.id}`}
                      onClick={() => {
                        setHomeTeam(club);
                        setShowHomeDrop(false);
                        setHomeSearch('');
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left text-sm transition ${
                        homeTeam.id === club.id ? 'bg-blue-600/20 text-blue-400 font-bold' : 'text-gray-300 hover:bg-white/5'
                      }`}
                    >
                      <img src={club.crest} alt={club.name} className="w-6 h-6 object-contain" referrerPolicy="no-referrer" />
                      <span>{club.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Swap Button */}
        <div className="md:col-span-2 flex justify-center pt-4 md:pt-0">
          <button
            onClick={handleSwap}
            className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-md text-xs font-bold text-white shadow-xl shadow-blue-900/20 active:scale-95 cursor-pointer uppercase tracking-wider"
          >
            vs
          </button>
        </div>

        {/* Away Team Selector */}
        <div className="md:col-span-5 relative">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block uppercase">Away Team</label>
          <div className="relative">
            <button
              onClick={() => { setShowAwayDrop(!showAwayDrop); setShowHomeDrop(false); }}
              className="w-full flex items-center justify-between bg-white/5 px-4 py-3 border border-white/10 rounded-xl text-left hover:bg-white/10 transition focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <div className="flex items-center space-x-3">
                <img src={awayTeam.crest} alt={awayTeam.name} className="w-8 h-8 object-contain" referrerPolicy="no-referrer" />
                <span className="font-medium text-gray-200">{awayTeam.name}</span>
              </div>
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </button>

            {showAwayDrop && (
              <div className="absolute z-35 mt-2 w-full bg-[#0d0d0d] border border-white/10 rounded-xl shadow-2xl max-h-60 overflow-y-auto backdrop-blur-lg">
                <div className="p-2 border-b border-white/10 sticky top-0 bg-[#0d0d0d]">
                  <input
                    type="text"
                    placeholder="Search away club..."
                    value={awaySearch}
                    onChange={(e) => setAwaySearch(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-gray-200 focus:outline-none"
                  />
                </div>
                <div className="p-1">
                  {filteredAwayTeams.map((club) => (
                    <button
                      key={`away-${club.id}`}
                      onClick={() => {
                        setAwayTeam(club);
                        setShowAwayDrop(false);
                        setAwaySearch('');
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left text-sm transition ${
                        awayTeam.id === club.id ? 'bg-blue-600/20 text-blue-400 font-bold' : 'text-gray-300 hover:bg-white/5'
                      }`}
                    >
                      <img src={club.crest} alt={club.name} className="w-6 h-6 object-contain" referrerPolicy="no-referrer" />
                      <span>{club.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Error state */}
      {error && (
        <div className="bg-rose-500/10 border border-rose-500/30 p-4 rounded-xl flex items-start space-x-3 text-rose-300">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* Loading Animation / State */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 bg-[#0d0d0d] border border-white/5 rounded-2xl shadow-xl">
          <RefreshCw className="w-10 h-10 text-blue-500 animate-spin mb-4" />
          <p className="text-gray-300 font-display font-medium">Consulting Match Predictor Engines...</p>
          <p className="text-xs text-gray-500 mt-1">Modeling millions of simulation trials & engaging Gemini commentary</p>
        </div>
      ) : (
        prediction && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Main Visualized Odds Card */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Matchup Header Details */}
              <div className="bg-[#0d0d0d] border border-white/5 p-6 rounded-2xl relative overflow-hidden shadow-2xl">
                <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
                
                <div className="flex justify-between items-center text-center pb-4 border-b border-white/5">
                  <div className="flex-1 flex flex-col items-center">
                    <img src={homeTeam.crest} alt={homeTeam.name} className="w-16 h-16 object-contain mb-2 filter drop-shadow-md" referrerPolicy="no-referrer" />
                    <h3 className="font-display font-bold text-white text-base md:text-lg">{homeTeam.shortName}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Home Team</p>
                  </div>
                  
                  <div className="px-4">
                    <span className="text-[10px] font-mono font-semibold bg-[#2563eb]/10 text-blue-400 px-3 py-1 rounded-full border border-blue-500/20 shadow-sm uppercase tracking-wider">
                      VS MATCHUP
                    </span>
                    <p className="text-xs text-gray-400 mt-2 font-mono">Standings Points</p>
                    <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                      {homeTeam.stats.points} pts : {awayTeam.stats.points} pts
                    </p>
                  </div>

                  <div className="flex-1 flex flex-col items-center">
                    <img src={awayTeam.crest} alt={awayTeam.name} className="w-16 h-16 object-contain mb-2 filter drop-shadow-md" referrerPolicy="no-referrer" />
                    <h3 className="font-display font-bold text-white text-base md:text-lg">{awayTeam.shortName}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Away Team</p>
                  </div>
                </div>

                {/* Horizontal Stacked Bar representing percentages, modeled strictly on Design HTML */}
                <div className="mt-6 space-y-4">
                  <div className="flex justify-between text-xs font-mono font-bold tracking-wide text-gray-400">
                    <span>Win Probability</span>
                    <span className="text-blue-500 italic">Expected Outcome</span>
                  </div>

                  <div className="h-12 w-full flex rounded-xl overflow-hidden mb-2 border border-white/10 shadow-xl">
                    <div 
                      style={{ width: `${prediction.home_win_pct}%` }} 
                      className="h-full bg-blue-600 flex items-center justify-center text-xs font-mono font-bold text-white transition-all duration-500 shadow-inner"
                      title="Home Win"
                    >
                      {prediction.home_win_pct >= 15 && `${prediction.home_win_pct}% HOME`}
                    </div>
                    <div 
                      style={{ width: `${prediction.draw_pct}%` }} 
                      className="h-full bg-gray-700 flex items-center justify-center text-xs font-mono font-bold text-white transition-all duration-500"
                      title="Draw"
                    >
                      {prediction.draw_pct >= 15 && `${prediction.draw_pct}% DRAW`}
                    </div>
                    <div 
                      style={{ width: `${prediction.away_win_pct}%` }} 
                      className="h-full bg-blue-900 flex items-center justify-center text-xs font-mono font-bold text-white transition-all duration-500"
                      title="Away Win"
                    >
                      {prediction.away_win_pct >= 15 && `${prediction.away_win_pct}% AWAY`}
                    </div>
                  </div>
                </div>
              </div>

              {/* Form & Streak badging block */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Home Form */}
                <div className="bg-[#0d0d0d] border border-white/5 p-5 rounded-2xl shadow-xl">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider uppercase font-bold">
                      {homeTeam.name} Form
                    </h4>
                  </div>
                  <div className="flex items-center space-x-2">
                    {prediction.home_form.map((outcome, idx) => (
                      <span
                        key={`home-form-${idx}`}
                        className={getFormClass(outcome)}
                      >
                        {outcome}
                      </span>
                    ))}
                    <span className="text-[10px] text-gray-500 inline-block font-mono ml-2">(Recent)</span>
                  </div>
                </div>

                {/* Away Form */}
                <div className="bg-[#0d0d0d] border border-white/5 p-5 rounded-2xl shadow-xl">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-2 h-2 bg-blue-900 rounded-full" />
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider uppercase font-bold">
                      {awayTeam.name} Form
                    </h4>
                  </div>
                  <div className="flex items-center space-x-2">
                    {prediction.away_form.map((outcome, idx) => (
                      <span
                        key={`away-form-${idx}`}
                        className={getFormClass(outcome)}
                      >
                        {outcome}
                      </span>
                    ))}
                    <span className="text-[10px] text-gray-500 inline-block font-mono ml-2">(Recent)</span>
                  </div>
                </div>
              </div>

              {/* Analyst Commentary Explanation patterned precisely on the Elegant Dark to match layout perfectly */}
              <div className="bg-gradient-to-br from-[#111] to-[#0a0a0a] rounded-2xl p-6 md:p-8 border border-blue-500/20 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <svg className="w-32 h-32 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                </div>
                
                <h3 className="flex items-center gap-2 text-blue-400 font-bold uppercase tracking-tighter text-sm mb-4">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                  AI Analyst Insight
                </h3>
                
                <p className="text-lg md:text-xl font-serif italic text-gray-300 leading-relaxed">
                  "{prediction.explanation}"
                </p>

                <div className="mt-6 flex items-center gap-4">
                  <div className="bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                    <span className="text-[10px] text-gray-500 block mb-1">STRENGTH DIFFERENTIAL</span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-blue-500 text-sm font-bold">
                        {Math.abs(prediction.home_win_pct - prediction.away_win_pct)}%
                      </span>
                      <span className="text-[10px] text-gray-400">probability gap</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Sidebar Columns - Stats & H2H */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Head To Head Records */}
              <div className="bg-[#0d0d0d] border border-white/5 p-5 rounded-2xl shadow-2xl space-y-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider uppercase font-medium flex items-center space-x-2">
                  <Trophy className="w-4 h-4 text-blue-500" />
                  <span>Head to Head Records</span>
                </h3>

                <div className="grid grid-cols-3 gap-2 text-center py-2">
                  <div className="bg-white/5 py-3 rounded-xl border border-white/5">
                    <p className="text-2xl font-bold font-display text-white">{prediction.head_to_head.home_wins}</p>
                    <p className="text-[9px] text-gray-500 mt-1 uppercase truncate font-mono">{homeTeam.shortName} Wins</p>
                  </div>
                  <div className="bg-white/5 py-3 rounded-xl border border-white/5">
                    <p className="text-2xl font-bold font-display text-gray-400">{prediction.head_to_head.draws}</p>
                    <p className="text-[9px] text-gray-500 mt-1 uppercase font-mono">Draws</p>
                  </div>
                  <div className="bg-white/5 py-3 rounded-xl border border-white/5">
                    <p className="text-2xl font-bold font-display text-white">{prediction.head_to_head.away_wins}</p>
                    <p className="text-[9px] text-gray-500 mt-1 uppercase truncate font-mono">{awayTeam.shortName} Wins</p>
                  </div>
                </div>

                <div className="text-[10px] text-gray-500 flex justify-between font-mono">
                  <span>Last 10 overall meetings</span>
                  <span>Stats compiled</span>
                </div>
              </div>

              {/* Club Season Metric Stats */}
              <div className="bg-[#0d0d0d] border border-white/5 p-5 rounded-2xl shadow-2xl space-y-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider uppercase font-medium">
                  Detailed Season Metrics
                </h3>

                <div className="space-y-3.5">
                  {/* Wins */}
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>{homeTeam.stats.wins} Wins</span>
                      <span className="font-mono uppercase font-bold text-gray-500 text-[10px]">Victory Count</span>
                      <span>{awayTeam.stats.wins} Wins</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full flex overflow-hidden">
                      <div style={{ width: `${(homeTeam.stats.wins / 38) * 100}%` }} className="bg-blue-600 h-full" />
                      <div className="flex-1 bg-white/5" />
                      <div style={{ width: `${(awayTeam.stats.wins / 38) * 100}%` }} className="bg-blue-900 h-full" />
                    </div>
                  </div>

                  {/* Scored */}
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>{homeTeam.stats.goalsScored} Goals</span>
                      <span className="font-mono uppercase font-bold text-gray-500 text-[10px]">Goals Scored</span>
                      <span>{awayTeam.stats.goalsScored} Goals</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full flex overflow-hidden">
                      <div style={{ width: `${(homeTeam.stats.goalsScored / 100) * 100}%` }} className="bg-blue-600 h-full" />
                      <div className="flex-1 bg-white/5" />
                      <div style={{ width: `${(awayTeam.stats.goalsScored / 100) * 100}%` }} className="bg-blue-900 h-full" />
                    </div>
                  </div>

                  {/* Conceded */}
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>{homeTeam.stats.goalsConceded} Goals</span>
                      <span className="font-mono uppercase font-bold text-gray-500 text-[10px]">Goals Conceded</span>
                      <span>{awayTeam.stats.goalsConceded} Goals</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full flex overflow-hidden">
                      <div style={{ width: `${(homeTeam.stats.goalsConceded / 80) * 100}%` }} className="bg-red-500/85 h-full" />
                      <div className="flex-1 bg-white/5" />
                      <div style={{ width: `${(awayTeam.stats.goalsConceded / 80) * 100}%` }} className="bg-orange-500/85 h-full" />
                    </div>
                  </div>
                </div>

                <div className="pt-2 text-[10px] text-gray-600 border-t border-white/5 text-center font-mono uppercase">
                  Data derived from league statistics database
                </div>
              </div>

            </div>

          </motion.div>
        )
      )}
    </div>
  );
}
