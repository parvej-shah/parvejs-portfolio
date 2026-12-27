import Image from "next/image";
import Link from "next/link";
import { Panel, Note, Reveal } from "./Panel";
import CallCard from "./CallCard";
import { aboutShort, hero, minions, problem, proof, workPanels } from "@/lib/site/content";
import portrait from "@/assets/images/banner-cutout.webp";

export function Hero() {
  return (
    <section className="site-white overflow-hidden">
      <div className="mx-auto max-w-[1024px] px-5 pb-20 pt-20 text-center sm:pb-28 sm:pt-28">
        <p className="site-eyebrow hero-rise">Parvej Shah · Founder, Minions.AI</p>
        <h1 className="site-display hero-rise-lcp mx-auto mt-4 max-w-[880px] text-[44px] sm:text-[64px] lg:text-[80px]">
          {hero.headline}
        </h1>
        <p
          className="site-sub hero-rise mx-auto mt-6 max-w-[640px] text-[19px] sm:text-[24px]"
          style={{ "--rise-delay": "80ms" }}
        >
          {hero.sub}
        </p>
        <div
          className="hero-rise mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-[17px] sm:text-[19px]"
          style={{ "--rise-delay": "140ms" }}
        >
          <Link href="/#talk" className="site-btn">
            Book a call
          </Link>
          <Link href="/#work" className="site-link">
            See the work
          </Link>
        </div>
        <div className="hero-rise mt-16 sm:mt-20" style={{ "--rise-delay": "220ms" }}>
          <CallCard />
        </div>
      </div>
    </section>
  );
}

export function Problem() {
  return (
    <Panel tone="gray" width="narrow" inner="text-center">
      <Reveal>
        <p className="site-display text-[32px] sm:text-[48px]">{problem.line}</p>
      </Reveal>
    </Panel>
  );
}

export function MinionsPanel() {
  return (
    <Panel tone="white" inner="text-center">
      <Reveal>
        <p className="text-[28px] font-extrabold tracking-tight text-[#1d1d1f] sm:text-[34px]">
          Minions<span className="text-[var(--site-accent)]">.AI</span>
        </p>
        <h2 className="site-display mx-auto mt-4 max-w-[760px] text-[36px] sm:text-[56px]">{minions.tagline}</h2>
        <p className="site-sub mx-auto mt-5 max-w-[620px] text-[19px] sm:text-[21px]">{minions.detail}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[17px] sm:text-[19px]">
          <a href={minions.url} target="_blank" rel="noopener noreferrer" className="site-link">
            Visit getminions.ai
          </a>
          <Link href="/projects/minions-ai" className="site-link">
            Read the case study
          </Link>
        </div>
      </Reveal>
    </Panel>
  );
}

export function Proof() {
  return (
    <Panel tone="gray" id="proof">
      <Reveal className="text-center">
        <p className="site-eyebrow">Minions.AI in production</p>
        <h2 className="site-display mx-auto mt-3 max-w-[720px] text-[36px] sm:text-[56px]">
          {proof.lead}
          <Note id={proof.leadNote} />
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {proof.tiles.map((tile, i) => (
          <Reveal key={tile.label} delay={i * 60} className="site-tile flex min-h-[220px] flex-col justify-between p-8 sm:p-10">
            <p className="site-num text-[48px] sm:text-[64px]">
              {tile.value}
              <Note id={tile.note} />
            </p>
            <p className="mt-6 text-[19px] leading-snug text-[#6e6e73]">{tile.label}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 text-center">
        <p className="text-[17px] text-[#6e6e73]">{proof.extra}</p>
      </Reveal>
    </Panel>
  );
}

export function Work({ projects = [] }) {
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const panels = workPanels.filter((panel) => bySlug.has(panel.slug));

  return (
    <section id="work">
      <div className="site-white">
        <div className="mx-auto max-w-[1024px] px-5 pb-4 pt-24 text-center sm:pt-32">
          <Reveal>
            <p className="site-eyebrow">Selected work</p>
            <h2 className="site-display mt-3 text-[40px] sm:text-[56px]">Built for real businesses.</h2>
          </Reveal>
        </div>
      </div>
      {panels.map((panel, i) => {
        const project = bySlug.get(panel.slug);
        const tone = i % 2 === 0 ? "white" : "gray";
        const image = panel.image || project?.gallery?.[0]?.url;
        return (
          <Panel key={panel.slug} tone={tone} inner="!py-20 sm:!py-24">
            <Reveal className="text-center">
              <h3 className="site-display text-[32px] sm:text-[48px]">{panel.name}</h3>
              <p className="site-sub mx-auto mt-3 max-w-[640px] text-[19px] sm:text-[24px]">{panel.line}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[17px]">
                <Link href={`/projects/${panel.slug}`} className="site-link">
                  Read case study
                </Link>
                {project?.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="site-link">
                    Visit site
                  </a>
                ) : null}
              </div>
            </Reveal>
            {image ? (
              <Reveal delay={80} className="mx-auto mt-12 max-w-[880px]">
                <div className="overflow-hidden rounded-[22px] border border-black/[0.06] bg-white shadow-[0_30px_60px_-40px_rgba(0,0,0,0.3)]">
                  <div className="flex h-7 items-center gap-1.5 border-b border-black/[0.06] bg-[#fbfbfd] px-3.5">
                    <span className="size-2.5 rounded-full bg-[#d2d2d7]" />
                    <span className="size-2.5 rounded-full bg-[#d2d2d7]" />
                    <span className="size-2.5 rounded-full bg-[#d2d2d7]" />
                  </div>
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={image}
                      alt={`${panel.name} screenshot`}
                      fill
                      sizes="(max-width: 960px) 100vw, 880px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </Reveal>
            ) : null}
            <Reveal className="mt-8 text-center">
              <p className="text-[15px] text-[#6e6e73]">{panel.outcome}</p>
            </Reveal>
          </Panel>
        );
      })}
      <div className={workPanels.length % 2 === 0 ? "site-white" : "site-gray"}>
        <div className="mx-auto max-w-[1024px] px-5 pb-20 text-center">
          <Link href="/projects" className="site-link text-[19px]">
            See all work
          </Link>
        </div>
      </div>
    </section>
  );
}

export function AboutShort() {
  return (
    <Panel tone="gray" id="about">
      <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="mx-auto w-full max-w-[360px]">
          <div className="overflow-hidden rounded-[28px] bg-white">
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
