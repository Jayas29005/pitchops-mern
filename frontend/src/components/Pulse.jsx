const STATUS_LABEL = { flowing: 'Flowing', building: 'Building', congested: 'Congested' };

function GateDot({ gate }) {
  return (
    <g className={`gatedot gatedot--${gate.status}`}>
      <circle cx={gate.x} cy={gate.y} r="26" className="gatedot__halo" />
      <circle cx={gate.x} cy={gate.y} r="14" className="gatedot__core" />
      <text x={gate.x} y={gate.y + 5} textAnchor="middle" className="gatedot__label">{gate.code}</text>
    </g>
  );
}

export default function Pulse({ gates, error }) {
  return (
    <section className="pulse" id="zones">
      <div className="section__head">
        <span className="section__num">Gate pulse</span>
        <h2>The stadium, read in real time</h2>
        <p>
          Each gate reports density, wait time, and accessibility status straight from MongoDB. The
          assistant below uses this exact feed to answer "which gate is fastest right now" — not a guess,
          the same numbers you see here.
        </p>
      </div>

      <div className="pulse__stage">
        <svg viewBox="0 0 640 640" role="img" aria-label="Stadium gate density map">
          <ellipse cx="320" cy="320" rx="260" ry="260" className="pulse__bowl" />
          <ellipse cx="320" cy="320" rx="150" ry="150" className="pulse__pitch" />
          {gates.map((g) => <GateDot key={g.id} gate={g} />)}
        </svg>
        <div className="pulse__legend">
          <span><i className="dot dot--low"></i>Flowing</span>
          <span><i className="dot dot--mid"></i>Building</span>
          <span><i className="dot dot--high"></i>Congested</span>
        </div>
      </div>

      {error && <p className="pulse__error">Can't reach the live feed right now ({error}). Is the API running?</p>}

      <div className="pulse__list">
        {gates.map((g) => (
          <div key={g.id} className={`gate-card gate-card--${g.status}`}>
            <div className="gate-card__top">
              <span className="gate-card__code">Gate {g.code}</span>
              <span className="gate-card__status">{STATUS_LABEL[g.status]}</span>
            </div>
            <p className="gate-card__name">{g.name}</p>
            <div className="gate-card__meta">
              <span>{g.waitTimeMinutes} min wait</span>
              <span>{g.density}% load</span>
              {g.accessible && <span className="gate-card__accessible">Step-free</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
