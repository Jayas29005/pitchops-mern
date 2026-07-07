import { useEffect, useState, useCallback } from 'react';
import { fetchGates } from './api';
import Scoreboard from './components/Scoreboard.jsx';
import Hero from './components/Hero.jsx';
import Pulse from './components/Pulse.jsx';
import Features from './components/Features.jsx';
import Assistant from './components/Assistant.jsx';
import Footer from './components/Footer.jsx';

const POLL_MS = 4000;

export default function App() {
  const [gates, setGates] = useState([]);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      const data = await fetchGates();
      setGates(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, POLL_MS);
    return () => clearInterval(id);
  }, [load]);

  const avgLoad = gates.length
    ? Math.round(gates.reduce((sum, g) => sum + g.density, 0) / gates.length)
    : null;

  return (
    <>
      <Scoreboard avgLoad={avgLoad} venue={gates[0]?.venue || 'MetLife Stadium'} />
      <Hero />
      <Pulse gates={gates} error={error} />
      <Features />
      <Assistant gates={gates} />
      <Footer />
    </>
  );
}
