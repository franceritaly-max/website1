// Layout puro (nessun React): trasforma un numero di fiori in punti
// lungo un'unica vite che sale, e quei punti in un path SVG liscio.

const SEGMENT_HEIGHT = 340; // px verticali dedicati a ciascun fiore
const AMPLITUDE = 24; // scarto dal centro, in % della larghezza
const CENTER_X = 50;

// Variazione deterministica per indice (non casuale ad ogni render),
// così la vite ha un andamento organico ma stabile.
function jitter(i) {
  return Math.sin(i * 12.9898) * 7;
}

export function computeFlowerPositions(count) {
  const positions = [];
  for (let i = 0; i < count; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    positions.push({
      x: CENTER_X + side * AMPLITUDE + jitter(i),
      y: i * SEGMENT_HEIGHT + SEGMENT_HEIGHT / 2,
    });
  }
  return positions;
}

export function totalHeight(count) {
  return Math.max(count, 1) * SEGMENT_HEIGHT;
}

// Spline di Catmull-Rom convertita in bezier cubiche: a differenza di
// una quadratica "a punti di controllo", questa passa ESATTAMENTE per
// ogni punto (fondamentale qui: i fiori devono sedere davvero sulla
// vite, non vicino ad essa — con pochi fiori, come all'inizio di una
// relazione, uno scarto anche piccolo si vede moltissimo).
export function buildVinePath(positions) {
  const L = positions.length;
  if (L === 0) return "";
  if (L === 1) return `M ${positions[0].x} ${positions[0].y}`;

  let d = `M ${positions[0].x} ${positions[0].y}`;
  for (let i = 0; i < L - 1; i++) {
    const p0 = positions[i - 1] ?? positions[i];
    const p1 = positions[i];
    const p2 = positions[i + 1];
    const p3 = positions[i + 2] ?? p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p2.x} ${p2.y}`;
  }
  return d;
}
