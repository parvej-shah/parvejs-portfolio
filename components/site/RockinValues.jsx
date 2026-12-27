import { Reveal } from "./Panel";
import ValueArt from "./ValueArt";

const accessibleName = (values) => `ROCKIN: ${values.map((v) => v.name).join(", ")}`;

// Pick: the five letters spell ROCKIN across the page, and each letter
// stands over its value. The word is the layout, so there is no table.
export function RockinLetters({ values }) {
  return (
    <>
      <p className="site-eyebrow">Our values</p>
      <h2 className="sr-only">{accessibleName(values)}</h2>
      <ol className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5">
        {values.map((value, i) => (
          <Reveal
            as="li"
            key={value.name}
            delay={i * 90}
            className="grid grid-cols-[84px_1fr] items-start gap-x-5 lg:block"
          >
            <span
              aria-hidden="true"
              className="site-display block text-[72px] !leading-[0.85] text-[var(--site-accent)] lg:text-[128px]"
            >
              {value.initial.toUpperCase()}
            </span>
            <div className="lg:mt-8">
              <ValueArt name={value.name} className="h-12 w-12 text-[var(--site-accent)] lg:h-16 lg:w-16" />
              <h3 className="site-display mt-4 text-[26px] sm:text-[28px]">{value.name}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#56656a] lg:max-w-[200px]">{value.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </>
  );
}

// Alternative: each value gets its own moment as you scroll, with a very
// large word and its drawing, alternating sides.
export function RockinMoments({ values }) {
  return (
    <>
      <p className="site-eyebrow">Our values</p>
      <h2 className="site-display mt-3 text-[56px] tracking-[0.06em] sm:text-[88px]" aria-label={accessibleName(values)}>
        <span aria-hidden="true">
          ROCK<span className="text-[var(--site-accent)]">IN</span>
        </span>
      </h2>
      <ol className="mt-8">
        {values.map((value, i) => (
          <Reveal
            as="li"
            key={value.name}
            className={`flex flex-col gap-6 py-16 sm:py-24 md:flex-row md:items-center md:gap-16 ${i % 2 ? "md:flex-row-reverse md:text-right" : ""}`}
          >
            <ValueArt name={value.name} className="h-20 w-20 shrink-0 text-[var(--site-accent)] sm:h-28 sm:w-28" />
            <div className="flex-1">
              <h3 className="site-display text-[56px] !leading-[0.95] sm:text-[104px]">
                <span className="text-[var(--site-accent)]">{value.name.slice(0, value.initial.length)}</span>
                {value.name.slice(value.initial.length)}
              </h3>
              <p className={`mt-4 max-w-[520px] text-[19px] leading-relaxed text-[#56656a] sm:text-[22px] ${i % 2 ? "md:ml-auto" : ""}`}>
                {value.text}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </>
  );
}
