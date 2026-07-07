require('dotenv').config();
const connectDB = require('../config/db');
const Gate = require('../models/Gate');

// Positions are laid out around a 640x640 SVG stadium bowl (see Pulse.jsx).
const GATES = [
  { code: 'A', name: 'North Plaza',        x: 320, y: 60,  density: 22, waitTimeMinutes: 2, accessible: true,  transit: 'NJ Transit rail platform' },
  { code: 'B', name: 'East Terrace',       x: 540, y: 180, density: 48, waitTimeMinutes: 6, accessible: false, transit: 'Lot E rideshare pickup' },
  { code: 'C', name: 'South Concourse',    x: 460, y: 500, density: 76, waitTimeMinutes: 14,accessible: true,  transit: 'Lot 5 shuttle stop' },
  { code: 'D', name: 'West Rock',          x: 180, y: 500, density: 34, waitTimeMinutes: 4, accessible: false, transit: 'Lot 15 parking' },
  { code: 'E', name: 'Riverside VIP',      x: 100, y: 180, density: 18, waitTimeMinutes: 1, accessible: true,  transit: 'VIP valet lane' },
  { code: 'F', name: 'Family Plaza',       x: 320, y: 580, density: 58, waitTimeMinutes: 9, accessible: true,  transit: 'Lot 8 shuttle stop' },
  { code: 'G', name: 'Media Gate',         x: 580, y: 400, density: 40, waitTimeMinutes: 5, accessible: false, transit: 'Media lot, Route 3' },
  { code: 'H', name: 'Accessible Gate 1',  x: 60,  y: 400, density: 26, waitTimeMinutes: 3, accessible: true,  transit: 'Accessible drop-off, Lot 1' },
];

async function seed() {
  await connectDB();
  await Gate.deleteMany({});
  await Gate.insertMany(GATES);
  console.log(`[seed] inserted ${GATES.length} gates`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('[seed] failed:', err);
  process.exit(1);
});
