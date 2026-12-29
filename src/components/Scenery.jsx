import "../prologue.css";

// Декоративные пейзажи: только природа, без орнаментов и «древних» знаков.
function forest(seed, base, min, max) {
  let r = seed;
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const p = (x, y) => `L${Math.round(x)} ${Math.round(y)}`;
  let d = `M-60 420V${base}`;
  for (let x = -40; x < 1480; ) {
    const h = min + rnd() * (max - min);
    const w = h * (0.3 + rnd() * 0.14);
    const c = x + w / 2;
    for (let i = 7; i > 0; i--) {
      const y = base - h * (1 - i / 7), hw = (w / 2) * (i / 7);
      d += p(c - hw, y + rnd() * 4) + p(c - hw * 0.4, y - h * 0.09);
    }
    d += p(c, base - h);
    for (let i = 1; i <= 7; i++) {
      const y = base - h * (1 - i / 7), hw = (w / 2) * (i / 7);
      d += p(c + hw * 0.4, y - h * 0.09) + p(c + hw, y + rnd() * 4);
    }
    x += w * (0.5 + rnd() * 0.4);
  }
  return `${d}V420Z`;
}

const far = forest(11, 340, 40, 100);
const middle = forest(29, 365, 60, 150);
const near = forest(47, 405, 90, 230);

export function Forest({ layer }) {
  const d = { far, middle, near }[layer];
  return (
    <svg className={`forest forest-${layer}`} viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Aurora() {
  return (
    <svg className="aurora-curtain" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#52665b" stopOpacity="0" />
          <stop offset="0.75" stopColor="#6fc49a" stopOpacity="0.55" />
          <stop offset="0.92" stopColor="#c6d9a0" stopOpacity="0.65" />
          <stop offset="1" stopColor="#6fc49a" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 120 }, (_, i) => {
        const bottom = 270 + 75 * Math.sin(i * 0.065) + 28 * Math.sin(i * 0.19);
        const height = 110 + 150 * Math.abs(Math.sin(i * 0.31) * Math.sin(i * 0.047 + 1));
        return (
          <rect key={i} x={i * 12.5 - 30} y={bottom - height} width="17" height={height}
            fill="url(#ray)" opacity={0.25 + 0.6 * Math.abs(Math.sin(i * 0.083))} />
        );
      })}
    </svg>
  );
}
