import { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from '../api';

const INTRO = "Kickoff is in a few hours. Ask me about gates, routes, accessibility, transit, or what to do with your recycling — I've got live venue data in front of me.";

export default function Assistant() {
  const [log, setLog] = useState([{ role: 'bot', text: INTRO }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const logRef = useRef(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [log]);

  async function handleSubmit(e) {
    e.preventDefault();
    const message = input.trim();
    if (!message || busy) return;
    setLog((l) => [...l, { role: 'user', text: message }]);
    setInput('');
    setBusy(true);
    try {
      const { reply } = await sendChatMessage(message);
      setLog((l) => [...l, { role: 'bot', text: reply }]);
    } catch (err) {
      setLog((l) => [...l, { role: 'bot', text: `Sorry, I couldn't reach the venue feed (${err.message}).` }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="assistant" id="assistant">
      <div className="section__head">
        <span className="section__num">Console</span>
        <h2>Ask PitchOps anything</h2>
        <p>Try: <em>"Fastest way to Gate C"</em> · <em>"¿Dónde está el baño accesible más cercano?"</em> · <em>"What's the crowd like at Gate B?"</em></p>
      </div>
      <div className="chat">
        <div className="chat__log" ref={logRef}>
          {log.map((m, i) => (
            <div className={`msg msg--${m.role === 'bot' ? 'bot' : 'user'}`} key={i}>
              <span className="msg__role">{m.role === 'bot' ? 'PitchOps' : 'You'}</span>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
        <form className="chat__form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about gates, routes, languages, transit…"
            autoComplete="off"
          />
          <button type="submit" className="btn btn--primary" disabled={busy}>{busy ? '…' : 'Send'}</button>
        </form>
        <p className="chat__note">Answers come from the Express API's <code>/api/chat</code> route, reading live gate documents from MongoDB.</p>
      </div>
    </section>
  );
}
