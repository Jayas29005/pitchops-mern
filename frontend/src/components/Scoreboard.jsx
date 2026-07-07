import { useEffect, useState } from 'react';

export default function Scoreboard({ avgLoad, venue }) {
  const [clock, setClock] = useState('--:--:--');

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString('en-US', { hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="scoreboard">
      <div className="scoreboard__inner">
        <div className="scoreboard__brand">
          <span className="brand__mark">PITCH<span className="brand__accent">OPS</span></span>
          <span className="brand__tag">FIFA World Cup 2026 · Stadium Intelligence</span>
        </div>
        <div className="scoreboard__stats">
          <div className="stat">
            <span className="stat__label">Live venue</span>
            <span className="stat__value">{venue}</span>
          </div>
          <div className="stat">
            <span className="stat__label">Capacity load</span>
            <span className="stat__value">{avgLoad === null ? '—' : `${avgLoad}%`}</span>
          </div>
          <div className="stat">
            <span className="stat__label">Local time</span>
            <span className="stat__value">{clock}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
