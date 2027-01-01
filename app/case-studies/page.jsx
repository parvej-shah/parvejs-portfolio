import Link from "next/link";
import Reveal from "@/components/Reveal";
import CaseStudyLabel from "@/components/site/CaseStudyLabel";
import { caseStudies } from "@/lib/site/caseStudies";

const title = "Minions.AI case studies: Bangla AI voice agents in Bangladesh | Parvej Shah";
const description =
  "Six Minions.AI voice agents, each labelled production, pilot, demo or in testing: lead qualification and sales calls for a cattle-feed distributor in Bangladesh, our own website agent, and three demos.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/case-studies" },
  openGraph: { type: "website", url: "/case-studies", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function CaseStudiesPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Minions.AI case studies",
    itemListElement: caseStudies.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      url: `https://parvejshah.com/case-studies/${c.slug}`,
    })),
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <section className="site-white">
        <div className="mx-auto max-w-[1180px] px-5 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-28">
          <Reveal>
            <p className="site-eyebrow">Minions.AI case studies</p>
            <h1 className="site-display mt-4 max-w-[900px] text-[44px] sm:text-[64px]">
              Voice agents, <em>measured honestly.</em>
            </h1>
            <p className="site-sub mt-5 max-w-[640px] text-[18px] sm:text-[20px]">
              Six agents we built at Minions.AI. One client runs them in production, one is our own, and the rest are
              demos or still in testing. Each one says which.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="site-white">
        <div className="mx-auto max-w-[1180px] px-5 pb-24 sm:px-8 sm:pb-32">
          <ol className="border-b border-[#ddd6cb]">
            {caseStudies.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={(i % 3) * 50} className="border-t border-[#ddd6cb]">
                <Link
                  href={`/case-studies/${c.slug}`}
                  className="group grid gap-5 py-8 sm:grid-cols-[56px_1fr_300px] sm:gap-8 sm:py-10"
                >
                  <span className="site-num text-[20px] text-[#56656a] sm:pt-1">{String(c.number).padStart(2, "0")}</span>
                  <span className="block">
                    <span className="flex flex-wrap items-center gap-3">
                      <CaseStudyLabel label={c.label} />
                      <span className="text-[14px] text-[#56656a]">{c.sector}</span>
                    </span>
                    <span className="site-display mt-4 block text-[32px] transition-colors group-hover:text-[var(--site-accent)] sm:text-[42px]">
                      {c.title}
                    </span>
                    <span className="mt-2 block max-w-[580px] text-[16px] leading-relaxed text-[#56656a] sm:text-[17px]">
                      {c.summary}
                    </span>
                    <span className="site-link mt-4 text-[15px]">Read the case study</span>
                  </span>
                  <span className="block sm:border-l sm:border-[#ddd6cb] sm:pl-8">
                    <span className="site-num block whitespace-nowrap text-[40px] sm:text-[48px]">{c.headline.value}</span>
                    <span className="mt-2 block text-[15px] leading-snug text-[#12242a]">{c.headline.text}</span>
                    <span className="mt-2 block text-[13px] text-[#56656a]">{c.period}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 max-w-[720px] text-[14px] leading-relaxed text-[#56656a]">
            Cases 1 and 2 are the same client.
          </p>
          <div className="mt-16 max-w-[720px]">
            <h2 className="site-display text-[30px] sm:text-[38px]">
              Which Minions.AI voice agents run in production?
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-[#2f3d41]">
              One agent runs in production: a lead-qualification agent for a cattle-feed distributor in
              Bangladesh, which held 2,292 conversations and qualified 1,132 dealers between 29 October
              and 26 December 2026. A second agent for the same client is a pilot, one agent is live on
              Minions.AI&apos;s own website, and the rest are demos or in testing. Each case study carries
              its label, period and source.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
