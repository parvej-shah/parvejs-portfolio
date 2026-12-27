import Image from "next/image";
import Link from "next/link";
import { Note, Reveal } from "./Panel";
import { aboutShort, hero, minions, proof, workPanels } from "@/lib/site/content";
import portrait from "@/assets/images/banner-cutout.webp";

// "AI should give businesses more time to be human." with the last word set
// in italic teal, so the belief line carries the accent, not a button.
function Headline({ text }) {
  const words = text.trim().split(" ");
  const last = words.pop();
  return (
    <>
      {words.join(" ")} <em>{last}</em>
    </>
  );
}

export function Hero() {
  return (
    <section className="site-white overflow-hidden">
      <div className="mx-auto grid max-w-[1180px] items-end gap-10 px-5 pt-12 sm:px-8 sm:pt-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div className="pb-4 lg:pb-24">
          <p className="hero-rise-lcp site-eyebrow">Parvej Shah &nbsp;·&nbsp; Founder, Minions.AI &nbsp;·&nbsp; Dhaka</p>
          <h1
            className="site-display hero-rise mt-6 text-[52px] sm:text-[80px] lg:text-[96px]"
            style={{ "--rise-delay": "60ms" }}
          >
            <Headline text={hero.headline} />
          </h1>
          <p
            className="site-sub hero-rise mt-7 max-w-[520px] text-[18px] sm:text-[20px]"
            style={{ "--rise-delay": "110ms" }}
          >
            {hero.sub}
          </p>
          <div className="hero-rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ "--rise-delay": "160ms" }}>
            <Link href="/#talk" className="site-btn">
              Book a call
            </Link>
            <Link href="/#work" className="site-link text-[16px]">
              See the work
            </Link>
          </div>
        </div>
        <figure className="hero-rise relative mx-auto w-full max-w-[420px] lg:max-w-none" style={{ "--rise-delay": "200ms" }}>
          <div className="relative overflow-hidden rounded-t-[200px] bg-[#e9e1d4]">
            <Image
              src={portrait}
              alt="Parvej Shah"
              priority
              sizes="(max-width: 1024px) 420px, 440px"
              className="block h-auto w-full pt-10"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}

export function MinionsBand() {
  return (
    <section className="site-black" id="minions">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <Reveal>
            <p className="site-eyebrow">What I'm building</p>
            <p className="mt-5 text-[22px] font-semibold tracking-tight text-[#fbfaf7]">
              Minions<span className="text-[#9fd6d2]">.AI</span>
            </p>
            <p className="site-display mt-8 text-[48px] !leading-[1.25] sm:text-[80px]" lang="bn">
              {minions.bigLine}
            </p>
            <p className="mt-6 max-w-[520px] text-[18px] leading-relaxed text-[#c9d4d5] sm:text-[20px]">{minions.tagline}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href={minions.priyaUrl} target="_blank" rel="noopener noreferrer" className="site-btn">
                Talk to Priya
              </a>
              <a href={minions.url} target="_blank" rel="noopener noreferrer" className="site-link text-[16px]">
                Visit getminions.ai
              </a>
            </div>
          </Reveal>

          <Reveal delay={80} className="self-end">
            <div className="border-l border-[#2a3d43] pl-7 sm:pl-10">
              <p className="text-[13px] uppercase tracking-[0.14em] text-[#9fb1b4]">How Priya answers the phone</p>
              <p className="site-bn mt-5 text-[30px] leading-[1.4] text-[#fbfaf7] sm:text-[36px]" lang="bn">
                “জি, আমি প্রিয়া, একটা এআই অ্যাসিস্ট্যান্ট।”
              </p>
              <p className="mt-4 text-[16px] leading-relaxed text-[#9fb1b4]">
                Priya takes orders, confirms deliveries and calls customers about payments, in everyday Bangla.
              </p>
              <a href={minions.priyaUrl} target="_blank" rel="noopener noreferrer" className="site-link mt-5 text-[15px]">
                Hear a real call
              </a>
            </div>
          </Reveal>
        </div>

        <div className="site-rule mt-24 pt-10 sm:mt-28">
          <Reveal>
            <p className="text-[16px] text-[#9fb1b4]">
              {proof.lead}
              <Note id={proof.leadNote} dark />
            </p>
          </Reveal>
          <dl className="mt-8 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {proof.tiles.map((tile, i) => (
              <Reveal
                key={tile.label}
                delay={i * 60}
                className={`pr-4 ${i % 2 ? "border-l border-[#2a3d43] pl-5" : ""} lg:border-l lg:border-[#2a3d43] lg:pl-6 ${i === 0 ? "lg:border-l-0 lg:pl-0" : ""}`}
              >
                <dt className="sr-only">{tile.label}</dt>
                <dd>
                  <span className="site-num block text-[40px] sm:text-[56px]">
                    {tile.value}
                    <Note id={tile.note} dark />
                  </span>
                  <span className="mt-3 block max-w-[220px] text-[14px] leading-snug text-[#9fb1b4]">{tile.label}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Work({ projects = [] }) {
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const rows = workPanels.filter((panel) => panel.slug !== "minions-ai" && bySlug.has(panel.slug));

  return (
    <section className="site-white" id="work">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="site-eyebrow">Selected work</p>
            <h2 className="site-display mt-4 text-[44px] sm:text-[64px]">
              Things I've <em>shipped.</em>
            </h2>
          </div>
          <p className="site-sub max-w-[520px] text-[18px] lg:justify-self-end">
            Products I built before Minions.AI, for a coaching centre, online shops, a research team and a University of Dhaka centre.
          </p>
        </Reveal>

        <ol className="mt-14 border-b border-[#ddd6cb]">
          {rows.map((row, i) => (
            <Reveal as="li" key={row.slug} delay={i * 50} className="border-t border-[#ddd6cb]">
              <Link
                href={`/projects/${row.slug}`}
                className="group grid items-center gap-5 py-8 sm:grid-cols-[56px_1fr_260px] sm:gap-8 sm:py-10"
              >
                <span className="site-num text-[20px] text-[#56656a]">{String(i + 1).padStart(2, "0")}</span>
                <span className="block">
                  <span className="site-display block text-[34px] transition-colors group-hover:text-[var(--site-accent)] sm:text-[44px]">
                    {row.name}
                  </span>
                  <span className="mt-2 block max-w-[560px] text-[16px] leading-relaxed text-[#56656a] sm:text-[17px]">
                    {row.line}
                  </span>
                  {row.outcome ? (
                    <span className="mt-3 block text-[14px] font-medium text-[var(--site-accent)]">{row.outcome}</span>
                  ) : null}
                </span>
                {row.image ? (
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-[10px] border border-[#ddd6cb] bg-[#f3efe8]">
                    <Image
                      src={row.image}
                      alt={`${row.name} screenshot`}
                      fill
                      sizes="(max-width: 640px) 100vw, 260px"
                      className="object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </span>
                ) : null}
              </Link>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10">
          <Link href="/projects" className="site-link text-[16px]">
            See all work
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function AboutShort() {
  return (
    <section className="site-gray" id="about">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="site-eyebrow">A note from me</p>
          <h2 className="site-display mt-4 text-[40px] sm:text-[52px]">Why I started <em>Minions.AI.</em></h2>
        </Reveal>
        <Reveal delay={80} className="max-w-[620px]">
          <div className="site-prose">
            {aboutShort.slice(1).map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="site-display mt-8 text-[32px] italic text-[#12242a]">Parvej</p>
          <Link href="/about" className="site-link mt-6 text-[16px]">
            Read the full story
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
