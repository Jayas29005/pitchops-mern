require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const Gate = require('./models/Gate');
const gatesRouter = require('./routes/gates');
const chatRouter = require('./routes/chat');

const app = express();
const PORT = process.env.PORT || 5000;
const SIM_INTERVAL = Number(process.env.SIMULATION_INTERVAL_MS) || 4000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/gates', gatesRouter);
app.use('/api/chat', chatRouter);

app.get('/api/health', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

// Serve the built React app in production (after `npm run build` in /frontend).
const clientDist = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(clientDist));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(clientDist, 'index.html'), (err) => {
    if (err) next();
  });
});

// Background "venue pulse": every tick, nudge each gate's density and wait
// time by a small random walk so the map and assistant feel alive without
// needing a real crowd-sensor feed plugged in yet.
function startSimulation() {
  setInterval(async () => {
    try {
      const gates = await Gate.find();
      await Promise.all(
        gates.map((g) => {
          const drift = Math.round((Math.random() - 0.5) * 12); // -6..+6
          const nextDensity = Math.min(100, Math.max(2, g.density + drift));
          const nextWait = Math.max(1, Math.round(nextDensity / 6 + (Math.random() - 0.5) * 2));
          g.density = nextDensity;
          g.waitTimeMinutes = nextWait;
          return g.save();
        })
      );
    } catch (err) {
      console.error('[sim] tick failed:', err.message);
    }
  }, SIM_INTERVAL);
}

connectDB().then(() => {
  startSimulation();
  app.listen(PORT, () => console.log(`[server] PitchOps API listening on :${PORT}`));
});
