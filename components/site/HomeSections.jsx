import Image from "next/image";
import Link from "next/link";
import { Panel, Note, Reveal } from "./Panel";
import { aboutShort, hero, minions, proof, workPanels } from "@/lib/site/content";
import portrait from "@/assets/images/banner-cutout.webp";

export function Hero() {
  return (
    <section className="site-white overflow-hidden">
      <div className="mx-auto max-w-[1024px] px-5 pt-14 text-center sm:pt-20">
        <h1 className="site-display hero-rise-lcp text-[56px] sm:text-[88px]">Parvej Shah</h1>
        <p
          className="hero-rise mx-auto mt-3 max-w-[720px] text-[24px] font-normal leading-tight tracking-[-0.02em] text-[#1d1d1f] sm:text-[32px]"
          style={{ "--rise-delay": "60ms" }}
        >
          {hero.headline}
        </p>
        <p className="hero-rise mt-3 text-[17px] text-[#6e6e73] sm:text-[19px]" style={{ "--rise-delay": "100ms" }}>
          Founder, Minions.AI
        </p>
        <div
          className="hero-rise mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
          style={{ "--rise-delay": "140ms" }}
        >
          <Link href="/#talk" className="site-btn">
            Book a call
          </Link>
          <Link href="/#work" className="site-btn-ghost">
            See the work
          </Link>
        </div>
      </div>
      <div className="hero-rise mx-auto mt-10 w-[300px] sm:mt-14 sm:w-[440px]" style={{ "--rise-delay": "200ms" }}>
        <Image src={portrait} alt="Parvej Shah" priority sizes="(max-width: 640px) 300px, 440px" className="block h-auto w-full" />
      </div>
    </section>
  );
}

export function MinionsBand() {
  return (
    <section className="site-black" id="minions">
      <div className="mx-auto max-w-[1024px] px-5 py-24 text-center sm:py-32">
        <Reveal>
          <p className="text-[21px] font-semibold tracking-tight text-[#f5f5f7] sm:text-[24px]">
            Minions<span className="text-[#86868b]">.AI</span>
          </p>
          <p className="site-display mt-6 text-[52px] !leading-[1.15] sm:text-[96px]" lang="bn">
            {minions.bigLine}
          </p>
          <p className="mx-auto mt-6 max-w-[640px] text-[19px] leading-snug text-[#a1a1a6] sm:text-[21px]">{minions.tagline}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[17px] sm:text-[19px]">
            <a href={minions.priyaUrl} target="_blank" rel="noopener noreferrer" className="site-link">
              Talk to Priya
            </a>
            <a href={minions.priyaUrl} target="_blank" rel="noopener noreferrer" className="site-link">
              Listen to a real call
            </a>
          </div>
        </Reveal>

        <div className="mt-24 border-t border-[#333336] pt-16 sm:mt-32">
          <Reveal>
            <p className="text-[17px] text-[#a1a1a6]">
              {proof.lead}
              <Note id={proof.leadNote} dark />
            </p>
          </Reveal>
          <div className="mt-10 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-6">
            {proof.tiles.map((tile, i) => (
              <Reveal key={tile.label} delay={i * 60}>
                <p className="site-num text-[44px] !text-[#f5f5f7] sm:text-[48px]">
                  {tile.value}
                  <Note id={tile.note} dark />
                </p>
                <p className="mx-auto mt-3 max-w-[200px] text-[15px] leading-snug text-[#a1a1a6]">{tile.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Work({ projects = [] }) {
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const cards = workPanels.filter((panel) => panel.slug !== "minions-ai" && bySlug.has(panel.slug));

  return (
    <section className="site-gray" id="work">
      <div className="mx-auto max-w-[1024px] px-5 py-24 sm:py-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="site-display text-[40px] sm:text-[56px]">Selected work.</h2>
          <Link href="/projects" className="site-link pb-2 text-[17px]">
            See all work
          </Link>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cards.map((card, i) => (
            <Reveal key={card.slug} delay={(i % 2) * 60} className="site-tile group overflow-hidden">
              <Link href={`/projects/${card.slug}`} className="flex h-full flex-col">
                <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                  <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#1d1d1f] sm:text-[32px]">
                    {card.name}
                  </h3>
                  <p className="mt-2 text-[17px] leading-snug text-[#1d1d1f]">{card.line}</p>
                  <span className="site-link mt-3 text-[17px]">Learn more</span>
                </div>
                {card.image ? (
                  <div className="relative mt-8 aspect-[16/10] overflow-hidden">
                    <Image
                      src={card.image}
                      alt={`${card.name} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 500px"
                      className="translate-x-[12%] translate-y-[6%] rounded-tl-[14px] object-cover object-left-top shadow-[0_0_0_1px_rgba(0,0,0,0.06)] transition-transform duration-500 ease-out group-hover:translate-y-[4%]"
                    />
                  </div>
                ) : null}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutShort() {
  return (
    <Panel tone="white" id="about">
      <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="mx-auto w-full max-w-[360px]">
          <div className="overflow-hidden rounded-[28px] bg-[#f5f5f7]">
            <Image
              src={portrait}
              alt="Parvej Shah"
              sizes="360px"
              className="h-auto w-full"
              placeholder="blur"
            />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <p className="site-eyebrow">About</p>
          <h2 className="site-display mt-3 text-[34px] sm:text-[44px]">{aboutShort[0]}</h2>
          <div className="site-prose mt-6">
            {aboutShort.slice(1).map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <Link href="/about" className="site-link mt-6 text-[19px]">
            Read more
          </Link>
        </Reveal>
      </div>
    </Panel>
  );
}
