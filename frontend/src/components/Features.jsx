const FEATURES = [
  { title: 'Navigation & wayfinding', body: 'Turn-by-turn, plain-language directions from any seat, parking level, or transit stop to the nearest open gate — adjusted live as gates fill up.' },
  { title: 'Crowd & queue intelligence', body: 'Density is stored per gate in MongoDB and re-computed on every simulation tick, feeding both the fan-facing assistant and a staff-facing early-warning brief.' },
  { title: 'Multilingual concierge', body: "Every answer is generated natively in the fan's language — not translated after the fact — so idioms, transit names, and local instructions stay accurate." },
  { title: 'Accessibility routing', body: 'Step-free routes, companion seating, sensory-quiet rooms, and assistive services are surfaced first, not buried in a general FAQ.' },
  { title: 'Transport & departure planning', body: "Post-match dispersal advice generated from real-time transit load, so 60,000 people aren't told to leave through the same three exits at once." },
  { title: 'Sustainability nudges', body: 'Reusable-cup return points, recycling stations, and low-carbon transit options are woven into ordinary answers, not a separate campaign nobody opens.' },
];

export default function Features() {
  return (
    <section className="features">
      <div className="section__head">
        <span className="section__num">Capabilities</span>
        <h2>Six problems, one console</h2>
      </div>
      <div className="feature-grid">
        {FEATURES.map((f) => (
          <article className="feature" key={f.title}>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
