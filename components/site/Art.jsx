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
