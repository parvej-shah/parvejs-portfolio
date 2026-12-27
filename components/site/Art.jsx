// Simple abstract pictures for the new site, drawn in its own colours.
// One idea each, a few shapes, and always decorative (aria-hidden), so they
// add no words. Motion, where there is any, stops for reduced motion.

// Minions.AI band: a call's sound wave that settles into the line of a hill.
export function CallWave({ className = "" }) {
  // Peaks get smaller from left to right until the line becomes a hill.
  const peaks = [46, 30, 52, 24, 38, 16, 22, 9, 12, 4];
  let d = "M0 120";
  let x = 0;
  peaks.forEach((h, i) => {
    const w = 34 + i * 4;
    d += ` Q ${x + w / 4} ${120 - h} ${x + w / 2} 120 Q ${x + (3 * w) / 4} ${120 + h * 0.6} ${x + w} 120`;
    x += w;
  });
  d += ` C ${x + 120} 120, ${x + 200} 70, ${x + 330} 74 S ${x + 520} 112, 1200 104`;
  return (
    <svg viewBox="0 40 1200 120" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <path d={d} fill="none" stroke="#9fd6d2" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// Case study 1: many lines narrow to a few. Roughly one line per hundred of
// the case's figures: 29 calls, 23 of them conversations, 11 AI-qualified.
// It is a picture of the idea, not a chart, so it carries no numbers.
export function NarrowingLines({ className = "" }) {
  const total = 29;
  const H = 240;
  const mid = H / 2;
  // Which stage each line ends at: 0 = no conversation, 1 = conversation
  // only, 2 = AI-qualified (reaches the right edge). Spread evenly.
  const pick = (n, of) => new Set(Array.from({ length: n }, (_, k) => Math.round(((k + 0.5) * of) / n - 0.5)));
  const talked = pick(23, total);
  const talkedList = [...Array(total).keys()].filter((i) => talked.has(i));
  const qualified = new Set([...pick(11, talkedList.length)].map((k) => talkedList[k]));
  const ends = [520, 800, 1000];
  const path = (y0, xEnd) => {
    const pts = [];
    for (let x = 0; x <= xEnd; x += 20) {
      const t = x / 1000;
      const ease = t * t * (3 - 2 * t);
      pts.push(`${x} ${(mid + (y0 - mid) * (1 - 0.6 * ease)).toFixed(1)}`);
    }
    return "M" + pts.join(" L");
  };
  return (
    <svg viewBox={`0 0 1000 ${H}`} className={className} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      {Array.from({ length: total }, (_, i) => {
        const y0 = 8 + ((H - 16) * i) / (total - 1);
        const stage = qualified.has(i) ? 2 : talked.has(i) ? 1 : 0;
        const keep = stage === 2;
        return (
          <path
            key={i}
            d={path(y0, ends[stage])}
            fill="none"
            stroke={keep ? "#0e5c63" : "#b9c6c8"}
            strokeWidth={keep ? 1.8 : 1.2}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

// Shared frame for the smaller pictures: thin teal lines, nothing filled
// but the odd dot, always decorative.
function LineArt({ viewBox, className = "", children }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="#0e5c63"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

// Goal line: small points of light spread out over a calm hill line, like
// the lights in the footer hills. Decorative, not a count.
export function SpreadingLights({ className = "" }) {
  const dots = [];
  for (let i = 0; i < 46; i++) {
    const x = 40 + ((i * 97) % 920);
    const y = 18 + ((i * 53) % 70) + (Math.abs(x - 500) / 500) * 40;
    dots.push(<circle key={i} cx={x} cy={y} r={i % 7 === 0 ? 3.4 : 2.2} fill="#0e5c63" stroke="none" opacity={0.35 + (i % 5) * 0.12} />);
  }
  return (
    <LineArt viewBox="0 0 1000 200" className={className}>
      {dots}
      <path d="M0 170 C 180 150, 320 128, 500 132 S 820 166, 1000 150" />
    </LineArt>
  );
}

// Purpose: open space and a horizon, with the sun just above it.
export function OpenHorizon({ className = "" }) {
  return (
    <LineArt viewBox="0 0 600 160" className={className}>
      <path d="M0 120 H 600" />
      <path d="M262 120 A 38 38 0 0 1 338 120" />
      <path d="M300 60 V 48 M254 78 L 246 70 M346 78 L 354 70" />
    </LineArt>
  );
}

// Case 2: the lead agent hands the dealer on to the sales agent.
export function HandOver({ className = "" }) {
  return (
    <LineArt viewBox="0 0 1000 200" className={className}>
      <path d="M0 130 H 488" stroke="#b9c6c8" />
      <path d="M512 130 C 640 130, 700 70, 860 70 H 1000" />
      <circle cx="500" cy="130" r="12" />
    </LineArt>
  );
}

// Case 3: a voice inside a web page.
export function VoiceOnPage({ className = "" }) {
  const wave = [6, 14, 24, 14, 30, 18, 10, 22, 12, 6];
  return (
    <LineArt viewBox="0 0 600 220" className={className}>
      <rect x="150" y="20" width="300" height="180" rx="14" />
      <path d="M150 50 H 450" />
      <circle cx="170" cy="35" r="2.5" fill="#0e5c63" stroke="none" />
      <circle cx="182" cy="35" r="2.5" fill="#0e5c63" stroke="none" />
      {wave.map((h, i) => (
        <path key={i} d={`M${237 + i * 14} ${125 - h} V ${125 + h}`} />
      ))}
    </LineArt>
  );
}

// Case 4 (demo): a calendar with one slot booked.
export function BookedSlot({ className = "" }) {
  const cells = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 5; c++)
      cells.push(<rect key={`${r}-${c}`} x={190 + c * 46} y={70 + r * 42} width="34" height="30" rx="5" stroke="#b9c6c8" />);
  return (
    <LineArt viewBox="0 0 600 220" className={className}>
      <rect x="170" y="30" width="260" height="176" rx="14" />
      <path d="M170 58 H 430" />
      {cells}
      <rect x="282" y="112" width="34" height="30" rx="5" />
      <path d="M291 127 l 6 6 l 11 -12" />
    </LineArt>
  );
}

// Case 5 (demo): one personal call going out.
export function CallingOut({ className = "" }) {
  return (
    <LineArt viewBox="0 0 600 220" className={className}>
      <circle cx="220" cy="110" r="6" fill="#0e5c63" stroke="none" />
      <path d="M250 80 A 42 42 0 0 1 250 140" />
      <path d="M280 56 A 76 76 0 0 1 280 164" />
      <path d="M310 32 A 110 110 0 0 1 310 188" />
    </LineArt>
  );
}

// Case 6 (in testing): one path that splits three ways.
export function ThreePaths({ className = "" }) {
  return (
    <LineArt viewBox="0 0 1000 220" className={className}>
      <path d="M0 110 H 420" />
      <path d="M420 110 C 560 110, 600 40, 760 40 H 940" />
      <path d="M420 110 H 940" />
      <path d="M420 110 C 560 110, 600 180, 760 180 H 940" />
      <circle cx="950" cy="40" r="8" />
      <circle cx="950" cy="110" r="8" />
      <circle cx="950" cy="180" r="8" />
    </LineArt>
  );
}
