export interface TeamStats {
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsScored: number;
  goalsConceded: number;
  points: number;
  homeStreak: string[]; // e.g. ["W", "D", "W", "W", "L"]
  awayStreak: string[];
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  tla: string; // Three letter acronym e.g. ARS, MCI
  crest: string;
  stats: TeamStats;
}

export interface Player {
  id: string;
  name: string;
  teamId: string;
  teamName: string;
  position: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';
  goals: number;
  assists: number;
  xG: number;
  minutesPlayed: number;
  passAccuracy: number; // percentage (e.g. 84.5)
  shots: number;
  yellowCards: number;
  redCards: number;
  rating: number; // average match rating e.g. 7.4
}

export interface HeadToHead {
  home_wins: number;
  draws: number;
  away_wins: number;
}

export interface MatchPrediction {
  home_win_pct: number;
  draw_pct: number;
  away_win_pct: number;
  home_form: string[];
  away_form: string[];
  head_to_head: HeadToHead;
  explanation: string;
  isAiGenerated?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface FantasySquadPlayer extends Player {
  roleInSquad: 'captain' | 'substitute' | 'starter';
}
