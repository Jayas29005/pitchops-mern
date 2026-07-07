# PitchOps — MERN Edition

A Node/Express + MongoDB + React rebuild of the PitchOps smart-stadium assistant. Same brief
(FIFA World Cup 2026 · Stadium Intelligence), same visual identity, now backed by a real database
and a running API instead of static demo data.

```
pitchops-mern/
├── backend/     Express API, Mongoose models, seed script, rule-based assistant
└── frontend/    React (Vite) app — scoreboard, hero, live gate map, chat console
```

## What's live vs. what you'd plug in

- **Gate data** lives in MongoDB (`Gate` model) and updates every few seconds via a background
  "venue pulse" simulation in `backend/server.js`, so the map and chat both react to changing
  density without a real crowd-sensor feed.
- **The assistant** (`backend/utils/assistant.js`) is rule-based and reads live documents from
  MongoDB — no external API key required, same idea as the original's "demo mode." If you want
  full generative answers, that function is the place to add an LLM call (it already assembles
  the live gate context you'd hand to a model).

## Prerequisites

- Node.js 18+
- A MongoDB instance (local `mongod`, or a free Atlas cluster — just drop the connection string
  into `backend/.env`)

## 1. Backend

```bash
cd backend
cp .env.example .env       # edit MONGO_URI if you're not running Mongo locally
npm install
npm run seed                # loads 8 demo gates for MetLife Stadium
npm run dev                 # starts the API on http://localhost:5000
```

## 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev                 # starts Vite on http://localhost:5173
```

Open http://localhost:5173 — the dev server proxies `/api/*` to the Express backend.

## 3. Production build

```bash
cd frontend && npm run build
cd ../backend && npm start
```

Express serves the built React app from `frontend/dist` alongside the API on the same port, so
you only need one process (and one Netlify/Render/Railway-style deploy) in production.

## API reference

| Method | Route          | Description                                  |
|--------|----------------|-----------------------------------------------|
| GET    | `/api/gates`   | All gates with live density/wait/status       |
| GET    | `/api/gates/:code` | One gate by code, e.g. `/api/gates/C`     |
| POST   | `/api/chat`    | `{ message }` → `{ reply }` from the assistant |
| GET    | `/api/health`  | Health check                                   |
