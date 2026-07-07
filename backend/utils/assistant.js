// Lightweight, deterministic assistant. No external API key required —
// this mirrors the original front-end "demo mode," just now reading real
// documents from MongoDB instead of a static JS file. If you want full
// generative answers, wire an LLM call in here using the gate context
// this function already assembles.

const SPANISH_HINTS = ['dónde', 'donde', 'baño', 'bano', 'accesible', 'está', 'esta', 'cuál', 'cual'];

function isSpanish(text) {
  const lower = text.toLowerCase();
  return SPANISH_HINTS.some((w) => lower.includes(w));
}

function findGateByCode(gates, text) {
  const lower = text.toLowerCase();
  return gates.find((g) => lower.includes(`gate ${g.code.toLowerCase()}`) || lower.includes(`puerta ${g.code.toLowerCase()}`));
}

function fastestGate(gates, { accessibleOnly = false } = {}) {
  const pool = accessibleOnly ? gates.filter((g) => g.accessible) : gates;
  return [...pool].sort((a, b) => a.waitTimeMinutes - b.waitTimeMinutes || a.density - b.density)[0];
}

function mostCongested(gates) {
  return [...gates].sort((a, b) => b.density - a.density)[0];
}

function describeGate(g, spanish) {
  const statusWord = { flowing: spanish ? 'fluyendo' : 'flowing', building: spanish ? 'acumulándose' : 'building', congested: spanish ? 'congestionado' : 'congested' }[g.status];
  if (spanish) {
    return `Puerta ${g.code} (${g.name}): ${g.waitTimeMinutes} min de espera, estado ${statusWord}.`;
  }
  return `Gate ${g.code} (${g.name}): ~${g.waitTimeMinutes} min wait, currently ${statusWord}.`;
}

function respond(message, gates) {
  const text = (message || '').trim();
  const lower = text.toLowerCase();
  const spanish = isSpanish(text);

  // Accessible / companion-services queries
  if (/accessib|wheelchair|baño accesible|companion|sensory/.test(lower)) {
    const best = fastestGate(gates, { accessibleOnly: true });
    if (!best) {
      return spanish
        ? 'No encuentro una puerta accesible disponible en este momento.'
        : "I don't see an accessible gate available right now.";
    }
    return spanish
      ? `La entrada accesible más cercana con buen flujo es la ${describeGate(best, true)} Ruta libre de escalones disponible.`
      : `The nearest accessible gate with good flow is ${describeGate(best, false)} Step-free route available, plus companion seating and sensory-quiet rooms nearby.`;
  }

  // Direct gate lookup, e.g. "what's the crowd like at gate C"
  const named = findGateByCode(gates, lower);
  if (named && /crowd|busy|congest|wait|line|queue/.test(lower)) {
    return describeGate(named, spanish);
  }
  if (named && /route|way|direction|how do i get/.test(lower)) {
    return spanish
      ? `Para llegar a la Puerta ${named.code}, sigue las señales hacia ${named.name}. Transporte cercano: ${named.transit}.`
      : `To reach Gate ${named.code} (${named.name}), follow signage toward that concourse. Nearest transit/parking: ${named.transit}.`;
  }

  // Fastest gate overall
  if (/fastest|quick|shortest|less crowded|which gate/.test(lower)) {
    const best = fastestGate(gates);
    return spanish
      ? `La opción más rápida ahora mismo es la ${describeGate(best, true)}`
      : `Right now your fastest option is ${describeGate(best, false)} Nearby transit: ${best.transit}.`;
  }

  // Crowd / general status
  if (/crowd|busy|congest/.test(lower)) {
    const worst = mostCongested(gates);
    const best = fastestGate(gates);
    return spanish
      ? `La más congestionada es la Puerta ${worst.code} (${worst.waitTimeMinutes} min). La más fluida es la Puerta ${best.code} (${best.waitTimeMinutes} min).`
      : `Gate ${worst.code} (${worst.name}) is the most congested right now at ~${worst.waitTimeMinutes} min. Gate ${best.code} (${best.name}) is flowing best at ~${best.waitTimeMinutes} min.`;
  }

  // Transit / dispersal / parking / leaving
  if (/transit|parking|leave|exit|depart|dispersal/.test(lower)) {
    const calmest = [...gates].sort((a, b) => a.density - b.density).slice(0, 2);
    const names = calmest.map((g) => `Gate ${g.code} (${g.transit})`).join(' or ');
    return spanish
      ? `Para salir, te recomendamos dirigirte a ${names} — tienen menor densidad de tránsito ahora mismo.`
      : `For the smoothest departure, head toward ${names} — transit load is lightest there right now.`;
  }

  // Sustainability
  if (/recycl|reusable|cup|sustainab|compost/.test(lower)) {
    return spanish
      ? 'Los puntos de devolución de vasos reutilizables y reciclaje están en cada concourse, junto a los stands de comida.'
      : 'Reusable-cup return points and recycling stations are at every concourse, right next to the concession stands — no need for a special trip.';
  }

  // Default: venue summary
  const flowing = gates.filter((g) => g.status === 'flowing').sort((a, b) => a.waitTimeMinutes - b.waitTimeMinutes).slice(0, 3);
  const list = flowing.map((g) => `Gate ${g.code} (${g.waitTimeMinutes} min)`).join(', ');
  return spanish
    ? `Ahora mismo fluyen mejor: ${list || 'todas las puertas con carga moderada'}. Pregúntame por rutas, accesibilidad o transporte.`
    : `Right now the best-flowing gates are ${list || 'fairly even across the venue'}. Ask me about routes, accessibility, or transit whenever you need it.`;
}

module.exports = { respond };
