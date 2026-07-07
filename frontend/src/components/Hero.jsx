export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero">
      <div className="hero__pitchlines" aria-hidden="true"></div>
      <div className="hero__inner">
        <p className="eyebrow">Live MERN stack, live at the gates</p>
        <h1 className="hero__headline">One assistant.<br />Every fan, volunteer,<br />and gate — covered.</h1>
        <p className="hero__sub">
          PitchOps is a Node/Express + MongoDB operations layer for World Cup venues: it reads live crowd
          signals from the database, answers fans in their own language, and hands staff a plain-English
          brief instead of a dashboard full of numbers — all rendered here in React.
        </p>
        <div className="hero__cta">
          <button className="btn btn--primary" onClick={() => scrollTo('assistant')}>Talk to the assistant</button>
          <button className="btn btn--ghost" onClick={() => scrollTo('zones')}>See live gate status</button>
        </div>
      </div>
    </section>
  );
}
