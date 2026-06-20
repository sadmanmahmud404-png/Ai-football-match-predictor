import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { PREMIER_LEAGUE_TEAMS, PLAYERS_DATA, predictMatchOffline } from "./src/data";
import { MatchPrediction, ChatMessage } from "./src/types";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API Client initialized successfully.");
  } else {
    console.warn("GEMINI_API_KEY is not defined in .env or is placeholder. Falling back to template-based commentary.");
  }
} catch (error) {
  console.error("Failed to initialize Gemini API Client:", error);
}

// In-Memory Explanations Cache to respect limits and avoid duplicate model queries
const explanationCache: Record<string, { explanation: string; timestamp: number }> = {};

// Helper to sanitize prediction parameters
function getPredictionKey(homeId: string, awayId: string): string {
  return `${homeId}_vs_${awayId}`;
}

// GET /api/teams
app.get("/api/teams", (req, res) => {
  try {
    res.json({ success: true, teams: PREMIER_LEAGUE_TEAMS });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch teams list" });
  }
});

// GET /api/players
app.get("/api/players", (req, res) => {
  try {
    res.json({ success: true, players: PLAYERS_DATA });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch players list" });
  }
});

// GET /api/predict?home={team_id}&away={team_id}
app.get("/api/predict", async (req, res) => {
  try {
    const { home, away } = req.query;
    if (!home || !away) {
      res.status(400).json({ success: false, error: "Both home and away team IDs are required." });
      return;
    }

    const homeId = home as string;
    const awayId = away as string;

    const homeTeam = PREMIER_LEAGUE_TEAMS.find(t => t.id === homeId);
    const awayTeam = PREMIER_LEAGUE_TEAMS.find(t => t.id === awayId);

    if (!homeTeam || !awayTeam) {
      res.status(404).json({ success: false, error: "One or both teams not found in our database." });
      return;
    }

    // Solve Prediction Offline using decision trees / stats factors
    const predictionBase = predictMatchOffline(homeTeam, awayTeam);
    const cacheKey = getPredictionKey(homeId, awayId);
    const ONE_DAY_MS = 24 * 60 * 60 * 1000;

    // Phase 3 — AI-Generated Explanations using Gemini
    let finalExplanation = predictionBase.explanation;
    let isAiGenerated = false;

    // Check Cache first
    if (explanationCache[cacheKey] && (Date.now() - explanationCache[cacheKey].timestamp < ONE_DAY_MS)) {
      finalExplanation = explanationCache[cacheKey].explanation;
      isAiGenerated = true;
    } else if (ai) {
      try {
        const prompt = `
          You are a professional football match analyst. Provide a premium, highly convincing 2-to-3 sentence analytical summary for the matchup between ${homeTeam.name} (Home) and ${awayTeam.name} (Away).
          
          Here are the match stats:
          - ${homeTeam.name} (Home): Played: ${homeTeam.stats.played}, Points: ${homeTeam.stats.points}, Goals Scored: ${homeTeam.stats.goalsScored}, Goals Conceded: ${homeTeam.stats.goalsConceded}, Recent Home Streak: ${homeTeam.stats.homeStreak.join(', ')}.
          - ${awayTeam.name} (Away): Played: ${awayTeam.stats.played}, Points: ${awayTeam.stats.points}, Goals Scored: ${awayTeam.stats.goalsScored}, Goals Conceded: ${awayTeam.stats.goalsConceded}, Recent Away Streak: ${awayTeam.stats.awayStreak.join(', ')}.
          - Head-to-Head (Last 10 games): ${homeTeam.shortName} wins: ${predictionBase.head_to_head.home_wins}, Draws: ${predictionBase.head_to_head.draws}, ${awayTeam.shortName} wins: ${predictionBase.head_to_head.away_wins}.
          
          Based on these metrics:
          - Home Win probability: ${predictionBase.home_win_pct}%
          - Draw probability: ${predictionBase.draw_pct}%
          - Away Win probability: ${predictionBase.away_win_pct}%
          
          Write a sophisticated 2-3 sentence commentary explaining why these percentages make sense, highlighting key elements like offensive efficiency, defensive record, and form. Speak in the tone of a seasoned, brilliant Sky Sports or Premier League analyst. Avoid generic fluff and do not invent any stats not present in this prompt.
        `;

        const modelRes = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
        });

        if (modelRes && modelRes.text) {
          finalExplanation = modelRes.text.trim();
          isAiGenerated = true;

          // Save to cache
          explanationCache[cacheKey] = {
            explanation: finalExplanation,
            timestamp: Date.now()
          };
        }
      } catch (geminiError) {
        console.error("Gemini context completion failed, using analytical fallback:", geminiError);
      }
    }

    const completePrediction: MatchPrediction = {
      ...predictionBase,
      explanation: finalExplanation,
      isAiGenerated
    };

    res.json({ success: true, prediction: completePrediction });
  } catch (error) {
    console.error("Prediction endpoint failed:", error);
    res.status(500).json({ success: false, error: "An error occurred during prediction analysis." });
  }
});

// GET /api/compare?p1={id}&p2={id}
app.get("/api/compare", (req, res) => {
  try {
    const { p1, p2 } = req.query;
    if (!p1 || !p2) {
      res.status(400).json({ success: false, error: "Two player IDs are required for comparison." });
      return;
    }

    const player1 = PLAYERS_DATA.find(p => p.id === p1);
    const player2 = PLAYERS_DATA.find(p => p.id === p2);

    if (!player1 || !player2) {
      res.status(404).json({ success: false, error: "One or both players could not be found." });
      return;
    }

    res.json({ success: true, player1, player2 });
  } catch (error) {
    res.status(500).json({ success: false, error: "An error occurred during player comparison." });
  }
});

// POST /api/chat - Let user query matches, tactics or ask anything about PL
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ success: false, error: "A message history array is required." });
      return;
    }

    const userMessage = messages[messages.length - 1]?.text;
    if (!userMessage) {
      res.status(400).json({ success: false, error: "Empty prompt is not permitted." });
      return;
    }

    let completionText = "I would be happy to discuss match analytics, but my AI core is currently offline. Rest assured, based on our local database, Manchester City stands as the reigning powerhouse while Arsenal possesses the sturdiest defense of the season!";

    if (ai) {
      // Build systemic context of PL teams and key players
      const teamsCtx = PREMIER_LEAGUE_TEAMS.map(t => 
        `- ${t.name}: Points: ${t.stats.points}, Goals: ${t.stats.goalsScored}/${t.stats.goalsConceded}, Recent Home: ${t.stats.homeStreak.join(',')}`
      ).join("\n");

      const topPlayersCtx = PLAYERS_DATA.slice(0, 10).map(p =>
        `- ${p.name} (${p.teamName}): Position: ${p.position}, Goals: ${p.goals}, Assists: ${p.assists}, xG: ${p.xG}, Rating: ${p.rating}`
      ).join("\n");

      const promptSystem = `
        You are an elite, brilliantly educated Football Coach and Match Tactician named "Gaffer AI".
        You have direct access to the Premier League Standings, form states, and detailed player metrics.
        
        Here is the current season context:
        ${teamsCtx}
        
        Key Top Performing Players:
        ${topPlayersCtx}
        
        Answer the user's sports questions with crisp tactical precision, flair, and accurate parameters from this dataset. 
        Always sound analytical, professional, and full of tactical depth (mentioning formations like 4-3-3, high-press indices, low blocks, xG dominance, or squad rotation if appropriate).
        Keep answers clean, structured, and under 5 sentences. No fake statistics.
      `;

      // Build complete chat contents structure matching standard Gemini API chats
      const promptContents = [
        { role: "user", parts: [{ text: userMessage }] }
      ];

      const modelRes = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userMessage,
        config: {
          systemInstruction: promptSystem,
          temperature: 0.7,
        },
      });

      if (modelRes && modelRes.text) {
        completionText = modelRes.text.trim();
      }
    }

    res.json({ success: true, response: completionText });
  } catch (error) {
    console.error("Chat endpoint error:", error);
    res.status(500).json({ success: false, error: "Tactical advisor went temporarily offline." });
  }
});

// POST /api/fantasy/suggest - AI suggests best roster planning
app.post("/api/fantasy/suggest", async (req, res) => {
  try {
    const { squad } = req.body; // Array of Player IDs
    if (!squad || !Array.isArray(squad) || squad.length === 0) {
      res.status(400).json({ success: false, error: "A valid list of player IDs in your fantasy squad is required." });
      return;
    }

    const selectedPlayers = PLAYERS_DATA.filter(p => squad.includes(p.id));
    if (selectedPlayers.length === 0) {
      res.status(404).json({ success: false, error: "None of the chosen squad players exist in our database." });
      return;
    }

    let analysisText = "Your fantasy team has solid foundation. We recommend choosing a captain with high goal-scoring frequency like Erling Haaland or Bukayo Saka, and starting players with high pass frequencies and average ratings above 7.30.";

    if (ai) {
      const playersListStr = selectedPlayers.map(p =>
        `- Name: ${p.name}, Team: ${p.teamName}, Pos: ${p.position}, G: ${p.goals}, A: ${p.assists}, xG: ${p.xG}, Rating: ${p.rating}`
      ).join("\n");

      const prompt = `
        You are an elite Fantasy Premier League (FPL) master manager.
        Given the following squad of players currently entered by the user:
        ${playersListStr}
        
        Provide the following FPL suggestions in a neat bulleted list:
        1. Captain pick: Choose the absolute best candidate with high xG/G or high assist rating, with explanation.
        2. Starting Lineup suggestions: Highlight who should definitely start based on player stats.
        3. Strategic transfers: Which other player from our wider pool of top stars (e.g., Erling Haaland, Cole Palmer, Bukayo Saka, Phil Foden, Martin Ødegaard, Alexis Mac Allister, James Maddison, Mohamed Salah) should they aim to target to upgrade their squad?

        Keep suggestions crisp, structured, and strictly grounded in real metrics. Tone: Savvy FPL guru.
      `;

      const modelRes = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      if (modelRes && modelRes.text) {
        analysisText = modelRes.text.trim();
      }
    }

    res.json({ success: true, advice: analysisText });
  } catch (error) {
    console.error("Fantasy suggest endpoint failed:", error);
    res.status(500).json({ success: false, error: "Fantasy advisor encountered an error." });
  }
});

// Create Server and Mount Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Run vite server dynamically in dev
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
