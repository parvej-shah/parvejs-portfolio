import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Panel";
import { CallWave, SpreadingLights } from "./Art";
import { aboutShort, answerBlock, goal, hero, minions, proof, workPanels } from "@/lib/site/content";
import portrait from "@/assets/images/parvej-hero-cutout.svg";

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
          <h1 className="site-display hero-rise-lcp text-[52px] sm:text-[80px] lg:text-[96px]">
            <Headline text={hero.headline} />
          </h1>
          <p className="hero-rise mt-7 text-[17px] text-[#56656a] sm:text-[19px]" style={{ "--rise-delay": "110ms" }}>
            Parvej Shah, founder of Minions.AI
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
          <Image
            src={portrait}
            alt="Parvej Shah"
            priority
            sizes="(max-width: 1024px) 420px, 440px"
            className="block h-auto w-full"
          />
        </figure>
      </div>
    </section>
  );
}

export function MinionsBand() {
  const lead = proof.tiles[2];
  return (
    <section className="site-black" id="minions">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-20">
          <Reveal>
            <p className="text-[22px] font-semibold tracking-tight text-[#fbfaf7]">
              Minions<span className="text-[#9fd6d2]">.AI</span>
            </p>
            <h2 className="site-display mt-8 text-[52px] !leading-[1.02] sm:text-[88px]">{minions.bigLine}</h2>
            <p className="mt-6 max-w-[640px] text-[19px] leading-snug text-[#c9d4d5] sm:text-[21px]">{minions.whatWeSell}</p>
            <a href={minions.priyaUrl} target="_blank" rel="noopener noreferrer" className="site-btn mt-10">
              Talk to Priya
            </a>
          </Reveal>

          <Reveal delay={80}>
            <figure className="border-l border-[#2a3d43] pl-7 sm:pl-10">
              <blockquote className="site-display text-[34px] !leading-[1.2] sm:text-[42px]">
                “Hi, I'm Priya, an AI assistant.”
              </blockquote>
            </figure>
          </Reveal>
        </div>

        <CallWave className="mt-20 block h-[56px] w-full sm:mt-24 sm:h-[90px]" />

        <Reveal className="mt-6 flex flex-wrap items-end justify-between gap-8 sm:mt-8">
          <p>
            <span className="site-num block text-[56px] sm:text-[80px]">
              {lead.value}
            </span>
            <span className="mt-2 block text-[16px] text-[#9fb1b4]">{lead.label} for one distributor, Oct to Dec 2026</span>
          </p>
          <Link href="/case-studies" className="site-link text-[16px]">
            See the case studies
          </Link>
        </Reveal>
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
        <Reveal>
          <h2 className="site-display text-[44px] sm:text-[64px]">
            Things I've <em>shipped.</em>
          </h2>
        </Reveal>

        <ol className="mt-14 border-b border-[#ddd6cb]">
          {rows.map((row, i) => (
            <Reveal as="li" key={row.slug} delay={i * 50} className="border-t border-[#ddd6cb]">
              <Link
                href={`/projects/${row.slug}`}
                className="group grid items-center gap-5 py-6 sm:grid-cols-[56px_1fr_220px] sm:gap-8 sm:py-8"
              >
                <span className="site-num text-[20px] text-[#56656a]">{String(i + 1).padStart(2, "0")}</span>
                <span className="block">
                  <span className="site-display block text-[34px] transition-colors group-hover:text-[var(--site-accent)] sm:text-[44px]">
                    {row.name}
                  </span>
                  <span className="mt-2 block text-[15px] text-[#56656a]">{row.kind}</span>
                </span>
                {row.image ? (
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-[10px] border border-[#ddd6cb] bg-[#f3efe8]">
                    <Image
                      src={row.image}
                      alt={`${row.name} screenshot`}
                      fill
                      sizes="(max-width: 640px) 100vw, 220px"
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

// One closing line before the booking section. 2036 follows "over the next
// decade" in the published LinkedIn About; it is a goal, not a result.
export function Goal() {
  return (
    <section className="site-white" id="goal">
      <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="site-display max-w-[900px] text-[36px] sm:text-[56px]">
            {goal.replace(/more time by 2036\.$/, "")}
            <em>more time</em> by 2036.
          </p>
        </Reveal>
        <SpreadingLights className="mt-12 block h-[110px] w-full sm:mt-16 sm:h-[170px]" />
      </div>
    </section>
  );
}

// Who Minions.AI is for, from the published case studies only: one production
// distribution case, plus reception/booking and invitation demos (labelled).
export function UseCases() {
  const cases = [
    {
      title: "Distribution teams",
      text: "Long dealer lists to qualify and follow up in Bangla, without your team phoning one by one.",
      href: "/case-studies/feed-dealer-lead-qualification",
      label: "Production case study",
    },
    {
      title: "Reception and booking",
      text: "Calls answered and appointments booked, including after hours.",
      href: "/case-studies/receptionist-booking-demo",
      label: "Demo",
    },
    {
      title: "Invitations and reminders",
      text: "Event invitations and follow-ups handled by voice, at list scale.",
      href: "/case-studies/toy-shop-invitations-demo",
      label: "Demo",
    },
  ];
  return (
    <section className="site-white" id="use-cases">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="site-eyebrow">Who it is for</p>
          <h2 className="site-display mt-4 text-[44px] sm:text-[64px]">
            Teams whose day is <em>phone calls.</em>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {cases.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <h3 className="site-display text-[28px]">{item.title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-[#2f3d41]">{item.text}</p>
              <Link href={item.href} className="site-link mt-4 inline-block text-[16px]">
                {item.label}
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 border-t border-[#ddd6cb] pt-10">
          <h3 className="site-display text-[28px]">How a pilot starts</h3>
          <ol className="mt-5 grid gap-6 text-[17px] leading-relaxed text-[#2f3d41] md:grid-cols-3">
            <li><strong>1. Book a 15-minute call.</strong> Tell me about the calls your team makes every day.</li>
            <li><strong>2. We map one call flow.</strong> The words, the questions and what a good outcome looks like.</li>
            <li><strong>3. Pilot on real calls.</strong> You see recordings, transcripts and results before deciding more.</li>
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

// Question-shaped heading with a direct answer, for search/answer engines
// and for a visitor who only reads one paragraph.
export function AnswerBlock() {
  return (
    <section className="site-white" id="what-minions-ai-does">
      <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <h2 className="site-display max-w-[900px] text-[36px] sm:text-[52px]">{answerBlock.question}</h2>
          <p className="mt-6 max-w-[760px] text-[17px] leading-relaxed text-[#56656a] sm:text-[19px]">
            {answerBlock.answer}
          </p>
          <Link href={proof.caseStudy} className="site-link mt-6 inline-block text-[16px]">
            Read the production case study
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
