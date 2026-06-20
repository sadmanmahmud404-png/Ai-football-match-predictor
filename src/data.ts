import { Team, Player } from './types';

export const PREMIER_LEAGUE_TEAMS: Team[] = [
  {
    id: "mancity",
    name: "Manchester City FC",
    shortName: "Man City",
    tla: "MCI",
    crest: "https://crests.thefootballcube.com/crest/65.png",
    stats: {
      played: 38,
      wins: 28,
      draws: 7,
      losses: 3,
      goalsScored: 96,
      goalsConceded: 34,
      points: 91,
      homeStreak: ["W", "W", "W", "D", "W"],
      awayStreak: ["W", "W", "D", "W", "W"]
    }
  },
  {
    id: "arsenal",
    name: "Arsenal FC",
    shortName: "Arsenal",
    tla: "ARS",
    crest: "https://crests.thefootballcube.com/crest/57.png",
    stats: {
      played: 38,
      wins: 28,
      draws: 5,
      losses: 5,
      goalsScored: 91,
      goalsConceded: 29,
      points: 89,
      homeStreak: ["W", "W", "W", "W", "D"],
      awayStreak: ["W", "D", "W", "L", "W"]
    }
  },
  {
    id: "liverpool",
    name: "Liverpool FC",
    shortName: "Liverpool",
    tla: "LIV",
    crest: "https://crests.thefootballcube.com/crest/64.png",
    stats: {
      played: 38,
      wins: 24,
      draws: 10,
      losses: 4,
      goalsScored: 86,
      goalsConceded: 41,
      points: 82,
      homeStreak: ["W", "D", "W", "W", "W"],
      awayStreak: ["D", "L", "W", "D", "W"]
    }
  },
  {
    id: "chelsea",
    name: "Chelsea FC",
    shortName: "Chelsea",
    tla: "CHE",
    crest: "https://crests.thefootballcube.com/crest/61.png",
    stats: {
      played: 38,
      wins: 18,
      draws: 9,
      losses: 11,
      goalsScored: 77,
      goalsConceded: 63,
      points: 63,
      homeStreak: ["W", "W", "W", "W", "L"],
      awayStreak: ["D", "W", "W", "L", "D"]
    }
  },
  {
    id: "manunited",
    name: "Manchester United FC",
    shortName: "Man United",
    tla: "MUN",
    crest: "https://crests.thefootballcube.com/crest/66.png",
    stats: {
      played: 38,
      wins: 18,
      draws: 6,
      losses: 14,
      goalsScored: 57,
      goalsConceded: 58,
      points: 60,
      homeStreak: ["W", "L", "D", "W", "L"],
      awayStreak: ["L", "W", "L", "W", "D"]
    }
  },
  {
    id: "tottenham",
    name: "Tottenham Hotspur FC",
    shortName: "Tottenham",
    tla: "TOT",
    crest: "https://crests.thefootballcube.com/crest/73.png",
    stats: {
      played: 38,
      wins: 20,
      draws: 6,
      losses: 12,
      goalsScored: 74,
      goalsConceded: 61,
      points: 66,
      homeStreak: ["W", "L", "W", "L", "W"],
      awayStreak: ["D", "W", "L", "L", "D"]
    }
  },
  {
    id: "astonvilla",
    name: "Aston Villa FC",
    shortName: "Aston Villa",
    tla: "AVL",
    crest: "https://crests.thefootballcube.com/crest/58.png",
    stats: {
      played: 38,
      wins: 20,
      draws: 8,
      losses: 10,
      goalsScored: 76,
      goalsConceded: 61,
      points: 68,
      homeStreak: ["D", "W", "L", "W", "D"],
      awayStreak: ["L", "D", "W", "L", "W"]
    }
  },
  {
    id: "newcastle",
    name: "Newcastle United FC",
    shortName: "Newcastle",
    tla: "NEW",
    crest: "https://crests.thefootballcube.com/crest/67.png",
    stats: {
      played: 38,
      wins: 18,
      draws: 6,
      losses: 14,
      goalsScored: 85,
      goalsConceded: 62,
      points: 60,
      homeStreak: ["W", "D", "W", "W", "D"],
      awayStreak: ["L", "W", "L", "L", "W"]
    }
  },
  {
    id: "westham",
    name: "West Ham United FC",
    shortName: "West Ham",
    tla: "WHU",
    crest: "https://crests.thefootballcube.com/crest/563.png",
    stats: {
      played: 38,
      wins: 14,
      draws: 10,
      losses: 14,
      goalsScored: 60,
      goalsConceded: 74,
      points: 52,
      homeStreak: ["D", "L", "D", "W", "L"],
      awayStreak: ["L", "W", "L", "D", "L"]
    }
  },
  {
    id: "brighton",
    name: "Brighton & Hove Albion FC",
    shortName: "Brighton",
    tla: "BHA",
    crest: "https://crests.thefootballcube.com/crest/397.png",
    stats: {
      played: 38,
      wins: 12,
      draws: 12,
      losses: 14,
      goalsScored: 55,
      goalsConceded: 62,
      points: 48,
      homeStreak: ["L", "W", "D", "L", "W"],
      awayStreak: ["D", "L", "L", "W", "D"]
    }
  },
  {
    id: "brentford",
    name: "Brentford FC",
    shortName: "Brentford",
    tla: "BRE",
    crest: "https://crests.thefootballcube.com/crest/402.png",
    stats: {
      played: 38,
      wins: 10,
      draws: 9,
      losses: 19,
      goalsScored: 56,
      goalsConceded: 65,
      points: 39,
      homeStreak: ["D", "W", "L", "D", "W"],
      awayStreak: ["L", "L", "W", "L", "L"]
    }
  },
  {
    id: "everton",
    name: "Everton FC",
    shortName: "Everton",
    tla: "EVE",
    crest: "https://crests.thefootballcube.com/crest/62.png",
    stats: {
      played: 38,
      wins: 13,
      draws: 9,
      losses: 16,
      goalsScored: 40,
      goalsConceded: 51,
      points: 48, // With points deductions adjusted
      homeStreak: ["W", "W", "W", "D", "W"],
      awayStreak: ["L", "D", "L", "L", "D"]
    }
  },
  {
    id: "crystalpalace",
    name: "Crystal Palace FC",
    shortName: "Crystal Palace",
    tla: "CRY",
    crest: "https://crests.thefootballcube.com/crest/354.png",
    stats: {
      played: 38,
      wins: 13,
      draws: 10,
      losses: 15,
      goalsScored: 57,
      goalsConceded: 58,
      points: 49,
      homeStreak: ["W", "W", "W", "D", "W"],
      awayStreak: ["D", "W", "L", "D", "W"]
    }
  },
  {
    id: "fulham",
    name: "Fulham FC",
    shortName: "Fulham",
    tla: "FUL",
    crest: "https://crests.thefootballcube.com/crest/63.png",
    stats: {
      played: 38,
      wins: 13,
      draws: 8,
      losses: 17,
      goalsScored: 55,
      goalsConceded: 61,
      points: 47,
      homeStreak: ["L", "W", "L", "D", "D"],
      awayStreak: ["D", "L", "W", "D", "L"]
    }
  },
  {
    id: "bournemouth",
    name: "AFC Bournemouth",
    shortName: "Bournemouth",
    tla: "BOU",
    crest: "https://crests.thefootballcube.com/crest/1044.png",
    stats: {
      played: 38,
      wins: 13,
      draws: 9,
      losses: 16,
      goalsScored: 54,
      goalsConceded: 67,
      points: 48,
      homeStreak: ["W", "W", "L", "W", "L"],
      awayStreak: ["L", "L", "W", "D", "W"]
    }
  },
  {
    id: "wolves",
    name: "Wolverhampton Wanderers FC",
    shortName: "Wolves",
    tla: "WOL",
    crest: "https://crests.thefootballcube.com/crest/76.png",
    stats: {
      played: 38,
      wins: 13,
      draws: 7,
      losses: 18,
      goalsScored: 50,
      goalsConceded: 65,
      points: 46,
      homeStreak: ["L", "L", "W", "L", "L"],
      awayStreak: ["D", "L", "D", "W", "L"]
    }
  },
  {
    id: "nottingham",
    name: "Nottingham Forest FC",
    shortName: "Nottingham",
    tla: "NFO",
    crest: "https://crests.thefootballcube.com/crest/351.png",
    stats: {
      played: 38,
      wins: 9,
      draws: 9,
      losses: 20,
      goalsScored: 49,
      goalsConceded: 67,
      points: 36,
      homeStreak: ["L", "W", "L", "D", "L"],
      awayStreak: ["W", "L", "W", "L", "D"]
    }
  },
  {
    id: "leicester",
    name: "Leicester City FC",
    shortName: "Leicester",
    tla: "LEI",
    crest: "https://crests.thefootballcube.com/crest/338.png",
    stats: {
      played: 38,
      wins: 11,
      draws: 8,
      losses: 19,
      goalsScored: 45,
      goalsConceded: 64,
      points: 41,
      homeStreak: ["W", "L", "D", "W", "L"],
      awayStreak: ["L", "L", "D", "L", "W"]
    }
  },
  {
    id: "ipswich",
    name: "Ipswich Town FC",
    shortName: "Ipswich",
    tla: "IPS",
    crest: "https://crests.thefootballcube.com/crest/340.png",
    stats: {
      played: 38,
      wins: 8,
      draws: 11,
      losses: 19,
      goalsScored: 40,
      goalsConceded: 72,
      points: 35,
      homeStreak: ["L", "D", "W", "L", "D"],
      awayStreak: ["L", "W", "L", "D", "L"]
    }
  },
  {
    id: "southampton",
    name: "Southampton FC",
    shortName: "Southampton",
    tla: "SOU",
    crest: "https://crests.thefootballcube.com/crest/341.png",
    stats: {
      played: 38,
      wins: 7,
      draws: 6,
      losses: 25,
      goalsScored: 36,
      goalsConceded: 78,
      points: 27,
      homeStreak: ["L", "L", "W", "L", "D"],
      awayStreak: ["L", "L", "L", "W", "L"]
    }
  }
];

export const PLAYERS_DATA: Player[] = [
  // Man City
  {
    id: "haaland",
    name: "Erling Haaland",
    teamId: "mancity",
    teamName: "Man City",
    position: "Forward",
    goals: 27,
    assists: 5,
    xG: 28.5,
    minutesPlayed: 2950,
    passAccuracy: 78.5,
    shots: 112,
    yellowCards: 4,
    redCards: 0,
    rating: 7.82
  },
  {
    id: "debruyne",
    name: "Kevin De Bruyne",
    teamId: "mancity",
    teamName: "Man City",
    position: "Midfielder",
    goals: 6,
    assists: 14,
    xG: 5.2,
    minutesPlayed: 1680,
    passAccuracy: 84.8,
    shots: 54,
    yellowCards: 2,
    redCards: 0,
    rating: 8.05
  },
  {
    id: "foden",
    name: "Phil Foden",
    teamId: "mancity",
    teamName: "Man City",
    position: "Forward",
    goals: 19,
    assists: 8,
    xG: 15.8,
    minutesPlayed: 2860,
    passAccuracy: 88.2,
    shots: 98,
    yellowCards: 2,
    redCards: 0,
    rating: 7.91
  },
  {
    id: "rodri",
    name: "Rodri",
    teamId: "mancity",
    teamName: "Man City",
    position: "Midfielder",
    goals: 8,
    assists: 9,
    xG: 6.4,
    minutesPlayed: 3120,
    passAccuracy: 92.5,
    shots: 62,
    yellowCards: 8,
    redCards: 1,
    rating: 8.11
  },

  // Arsenal
  {
    id: "saka",
    name: "Bukayo Saka",
    teamId: "arsenal",
    teamName: "Arsenal",
    position: "Forward",
    goals: 16,
    assists: 9,
    xG: 14.9,
    minutesPlayed: 2920,
    passAccuracy: 82.3,
    shots: 87,
    yellowCards: 4,
    redCards: 0,
    rating: 7.85
  },
  {
    id: "odegaard",
    name: "Martin Ødegaard",
    teamId: "arsenal",
    teamName: "Arsenal",
    position: "Midfielder",
    goals: 8,
    assists: 10,
    xG: 7.8,
    minutesPlayed: 3100,
    passAccuracy: 86.9,
    shots: 71,
    yellowCards: 2,
    redCards: 0,
    rating: 7.78
  },
  {
    id: "rice",
    name: "Declan Rice",
    teamId: "arsenal",
    teamName: "Arsenal",
    position: "Midfielder",
    goals: 7,
    assists: 8,
    xG: 5.4,
    minutesPlayed: 3220,
    passAccuracy: 90.1,
    shots: 43,
    yellowCards: 3,
    redCards: 0,
    rating: 7.69
  },
  {
    id: "saliba",
    name: "William Saliba",
    teamId: "arsenal",
    teamName: "Arsenal",
    position: "Defender",
    goals: 2,
    assists: 1,
    xG: 1.5,
    minutesPlayed: 3420,
    passAccuracy: 92.8,
    shots: 12,
    yellowCards: 4,
    redCards: 0,
    rating: 7.48
  },

  // Liverpool
  {
    id: "salah",
    name: "Mohamed Salah",
    teamId: "liverpool",
    teamName: "Liverpool",
    position: "Forward",
    goals: 18,
    assists: 10,
    xG: 19.1,
    minutesPlayed: 2560,
    passAccuracy: 78.1,
    shots: 104,
    yellowCards: 2,
    redCards: 0,
    rating: 7.74
  },
  {
    id: "diaz",
    name: "Luis Díaz",
    teamId: "liverpool",
    teamName: "Liverpool",
    position: "Forward",
    goals: 8,
    assists: 5,
    xG: 9.9,
    minutesPlayed: 2420,
    passAccuracy: 83.4,
    shots: 75,
    yellowCards: 3,
    redCards: 0,
    rating: 7.39
  },
  {
    id: "macallister",
    name: "Alexis Mac Allister",
    teamId: "liverpool",
    teamName: "Liverpool",
    position: "Midfielder",
    goals: 5,
    assists: 5,
    xG: 4.8,
    minutesPlayed: 2580,
    passAccuracy: 87.2,
    shots: 41,
    yellowCards: 6,
    redCards: 1,
    rating: 7.42
  },
  {
    id: "vandijk",
    name: "Virgil van Dijk",
    teamId: "liverpool",
    teamName: "Liverpool",
    position: "Defender",
    goals: 2,
    assists: 2,
    xG: 2.1,
    minutesPlayed: 3060,
    passAccuracy: 91.4,
    shots: 26,
    yellowCards: 3,
    redCards: 1,
    rating: 7.55
  },

  // Chelsea
  {
    id: "palmer",
    name: "Cole Palmer",
    teamId: "chelsea",
    teamName: "Chelsea",
    position: "Midfielder",
    goals: 22,
    assists: 11,
    xG: 18.2,
    minutesPlayed: 2620,
    passAccuracy: 83.1,
    shots: 92,
    yellowCards: 7,
    redCards: 0,
    rating: 7.98
  },
  {
    id: "jackson",
    name: "Nicolas Jackson",
    teamId: "chelsea",
    teamName: "Chelsea",
    position: "Forward",
    goals: 14,
    assists: 5,
    xG: 16.3,
    minutesPlayed: 2540,
    passAccuracy: 79.0,
    shots: 78,
    yellowCards: 10,
    redCards: 0,
    rating: 7.15
  },
  {
    id: "enzo",
    name: "Enzo Fernández",
    teamId: "chelsea",
    teamName: "Chelsea",
    position: "Midfielder",
    goals: 3,
    assists: 2,
    xG: 4.0,
    minutesPlayed: 2150,
    passAccuracy: 87.3,
    shots: 40,
    yellowCards: 6,
    redCards: 0,
    rating: 7.22
  },

  // Man United
  {
    id: "fernandes",
    name: "Bruno Fernandes",
    teamId: "manunited",
    teamName: "Man United",
    position: "Midfielder",
    goals: 10,
    assists: 8,
    xG: 9.5,
    minutesPlayed: 3120,
    passAccuracy: 80.5,
    shots: 91,
    yellowCards: 8,
    redCards: 0,
    rating: 7.65
  },
  {
    id: "garnacho",
    name: "Alejandro Garnacho",
    teamId: "manunited",
    teamName: "Man United",
    position: "Forward",
    goals: 7,
    assists: 4,
    xG: 7.9,
    minutesPlayed: 2320,
    passAccuracy: 78.4,
    shots: 73,
    yellowCards: 4,
    redCards: 0,
    rating: 7.12
  },
  {
    id: "hojlund",
    name: "Rasmus Højlund",
    teamId: "manunited",
    teamName: "Man United",
    position: "Forward",
    goals: 10,
    assists: 2,
    xG: 9.1,
    minutesPlayed: 2180,
    passAccuracy: 74.2,
    shots: 38,
    yellowCards: 2,
    redCards: 0,
    rating: 6.98
  },

  // Tottenham
  {
    id: "son",
    name: "Heung-min Son",
    teamId: "tottenham",
    teamName: "Tottenham",
    position: "Forward",
    goals: 17,
    assists: 10,
    xG: 13.5,
    minutesPlayed: 2940,
    passAccuracy: 84.1,
    shots: 72,
    yellowCards: 0,
    redCards: 0,
    rating: 7.58
  },
  {
    id: "maddison",
    name: "James Maddison",
    teamId: "tottenham",
    teamName: "Tottenham",
    position: "Midfielder",
    goals: 4,
    assists: 9,
    xG: 5.3,
    minutesPlayed: 2010,
    passAccuracy: 85.3,
    shots: 51,
    yellowCards: 4,
    redCards: 0,
    rating: 7.42
  },

  // Aston Villa
  {
    id: "watkins",
    name: "Ollie Watkins",
    teamId: "astonvilla",
    teamName: "Aston Villa",
    position: "Forward",
    goals: 19,
    assists: 13,
    xG: 17.8,
    minutesPlayed: 3200,
    passAccuracy: 76.2,
    shots: 97,
    yellowCards: 3,
    redCards: 0,
    rating: 7.54
  },
  {
    id: "mcginn",
    name: "John McGinn",
    teamId: "astonvilla",
    teamName: "Aston Villa",
    position: "Midfielder",
    goals: 6,
    assists: 4,
    xG: 5.1,
    minutesPlayed: 2980,
    passAccuracy: 83.9,
    shots: 42,
    yellowCards: 9,
    redCards: 1,
    rating: 7.28
  },

  // Newcastle
  {
    id: "isak",
    name: "Alexander Isak",
    teamId: "newcastle",
    teamName: "Newcastle",
    position: "Forward",
    goals: 21,
    assists: 2,
    xG: 19.3,
    minutesPlayed: 2260,
    passAccuracy: 80.1,
    shots: 71,
    yellowCards: 2,
    redCards: 0,
    rating: 7.49
  },
  {
    id: "gordon",
    name: "Anthony Gordon",
    teamId: "newcastle",
    teamName: "Newcastle",
    position: "Forward",
    goals: 11,
    assists: 10,
    xG: 10.2,
    minutesPlayed: 2910,
    passAccuracy: 81.5,
    shots: 63,
    yellowCards: 10,
    redCards: 1,
    rating: 7.35
  }
];

// Helper to calculate a simulation of predictions between any two Premier league teams based on stats.
export function predictMatchOffline(homeTeam: Team, awayTeam: Team): {
  home_win_pct: number;
  draw_pct: number;
  away_win_pct: number;
  home_form: string[];
  away_form: string[];
  head_to_head: { home_wins: number; draws: number; away_wins: number };
  explanation: string;
} {
  // Let's compute a simple but highly realistic prediction model based on points, goal differences, and form.
  const homePoints = homeTeam.stats.points;
  const awayPoints = awayTeam.stats.points;

  // Form points calculation: W=3, D=1, L=0
  const getFormScore = (streak: string[]) => {
    return streak.reduce((acc, val) => acc + (val === "W" ? 3 : val === "D" ? 1 : 0), 0);
  };

  const homeFormScore = getFormScore(homeTeam.stats.homeStreak);
  const awayFormScore = getFormScore(awayTeam.stats.awayStreak);

  // Goal ratio calculation (avg scored per match minusavg conceded)
  const homeGoalDiffFactor = (homeTeam.stats.goalsScored - homeTeam.stats.goalsConceded) / homeTeam.stats.played;
  const awayGoalDiffFactor = (awayTeam.stats.goalsScored - awayTeam.stats.goalsConceded) / awayTeam.stats.played;

  // Home advantage factor
  const homeAdvantage = 0.25;

  // Base score calculation
  const homePower = homePoints * 0.4 + homeFormScore * 1.5 + homeGoalDiffFactor * 8.0 + homeAdvantage * 10;
  const awayPower = awayPoints * 0.4 + awayFormScore * 1.5 + awayGoalDiffFactor * 8.0;

  // Generate head-to-head records analytically based on team quality, with a seed-like deterministic generation
  const h2hSeed = homeTeam.name.length + awayTeam.name.length;
  const h2hSum = 10;
  let homeH2HWins = 0;
  let draws = 0;
  let awayH2HWins = 0;

  if (homePoints > awayPoints + 15) {
    homeH2HWins = 6 + (h2hSeed % 3);
    draws = 2 + (h2hSeed % 2);
    awayH2HWins = h2hSum - homeH2HWins - draws;
  } else if (awayPoints > homePoints + 15) {
    awayH2HWins = 6 + (h2hSeed % 3);
    draws = 2 + (h2hSeed % 2);
    homeH2HWins = h2hSum - awayH2HWins - draws;
  } else {
    homeH2HWins = 4 + (h2hSeed % 2);
    draws = 3 + (h2hSeed % 2);
    awayH2HWins = h2hSum - homeH2HWins - draws;
  }

  // Softmax on powers to derive percentages
  const totalPower = homePower + awayPower;
  const homeRatio = homePower / totalPower;
  const awayRatio = awayPower / totalPower;

  // Establish base probabilities
  let home_win_pct = Math.round((0.40 + (homeRatio - awayRatio) * 0.6) * 100);
  let away_win_pct = Math.round((0.35 + (awayRatio - homeRatio) * 0.6) * 100);
  
  // Ensure sanity limits
  if (home_win_pct < 10) home_win_pct = 10;
  if (away_win_pct < 10) away_win_pct = 10;
  
  let draw_pct = 100 - home_win_pct - away_win_pct;
  if (draw_pct < 15) {
    draw_pct = 20;
    // recalibrate
    const multiplier = 80 / (home_win_pct + away_win_pct);
    home_win_pct = Math.round(home_win_pct * multiplier);
    away_win_pct = 100 - home_win_pct - draw_pct;
  }

  // Build high-class fallback/template analysis explanation
  const homeAvgGoals = (homeTeam.stats.goalsScored / homeTeam.stats.played).toFixed(1);
  const awayAvgGoals = (awayTeam.stats.goalsScored / awayTeam.stats.played).toFixed(1);
  
  const higherRanked = homePoints >= awayPoints ? homeTeam.shortName : awayTeam.shortName;
  const goalsAnalysis = `${homeTeam.shortName} averages ${homeAvgGoals} goals per match, while ${awayTeam.shortName} concedes ${ (awayTeam.stats.goalsConceded / awayTeam.stats.played).toFixed(1) } per game.`;
  const formAnalysis = `${homeTeam.shortName} has acquired ${homeFormScore} form points in their last 5 matchups, compared to ${awayTeam.shortName}'s ${awayFormScore}.`;
  
  const explanation = `${higherRanked} holds a statistical advantage based on recent table position. ${goalsAnalysis} ${formAnalysis} The home advantage gives ${homeTeam.shortName} a further boost in this highly anticipated clash.`;

  return {
    home_win_pct,
    draw_pct,
    away_win_pct,
    home_form: homeTeam.stats.homeStreak,
    away_form: awayTeam.stats.awayStreak,
    head_to_head: {
      home_wins: homeH2HWins,
      draws: draws,
      away_wins: awayH2HWins
    },
    explanation
  };
}
