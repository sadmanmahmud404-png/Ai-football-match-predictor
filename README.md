# AI Football Match Predictor

An advanced AI-powered tactical suite for Premier League predictions, player comparison, grounding chat assistant, and fantasy roster recommendations. Driven by a deterministic match statistical simulator and **Google Gemini** (`gemini-3.5-flash`).

---

## 🚀 App Architecture

*   **Frontend**: React (Vite) + Tailwind CSS + Lucide Icons + Motion (Animations).
*   **Backend**: Node.js + Express + Google GenAI SDK (`@google/genai`).
*   **Predictor**: Multi-variable statistical home/away power calculation featuring streak form points, goal difference efficiency, and pre-seeded, dynamically calculated Head-To-Head models.
*   **AI Briefings**: Integrated Google Gemini providing full match commentaries and tactical insights on team selections.

---

## 🛠️ Installation & Setup

### 1. Prerequisites
Ensure you have **Node.js 18+** installed on your workstation.

### 2. Configure Environment `.env`
Create a `.env` file at the root:

```env
# Google Gemini API Key (Automatically injected in AI Studio)
GEMINI_API_KEY="your_api_key_here"

# (Optional) Football Data API Key
FOOTBALL_DATA_API_KEY="your_football_data_key"
```

> **How to retrieve a Google Gemini API Key:** Access the keys through Google AI Studio at [aistudio.google.com](https://aistudio.google.com/).

### 3. Install Dependencies
Run the following at the root directory:
```bash
npm install
```

### 4. Boot Dev Servers
To launch the full-stack system in development mode:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the suite!

### 5. Production Compilation
To build and start the compiled Express server bundle:
```bash
npm run build
npm run start
```
This prepares static assets using Vite, bundles `/server.ts` to `/dist/server.cjs` with `esbuild`, and spins up Node.

---

## ⚽ Features Included

1.  **Match Predictor Panel** (Phase 1 & Phase 3)
    *   Pick any two Premier League clubs to calculate Home Win / Draw / Away Win likelihood.
    *   Glance at colored form gauges (`W` / `D` / `L` badges) for home/away streaks.
    *   Read professional expert analyst commentaries drafted by Google Gemini.
2.  **Player Comparison Lab** (Phase 2)
    *   Select two star athletes to view side-by-side performance grids (Goals, Assists, xG, Rating, Passing, and Cards).
    *   Dynamically highlights who holds statistical advantages.
3.  **Grounding Coach Chat** (Phase 4)
    *   Converse directly with "Gaffer AI" about squad structures, tactics, and player ratings.
4.  **Scout & Fantasy Planner** (Phase 4)
    *   Draft a custom star lineup to optimize captains, start-lineups, and star priority transfer targets.
