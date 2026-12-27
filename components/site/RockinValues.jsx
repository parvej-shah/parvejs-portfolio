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
