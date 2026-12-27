import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import CaseStudyLabel from "@/components/site/CaseStudyLabel";
import { NarrowingLines } from "@/components/site/Art";

// One simple picture per case study, added as Parvej approves the style.
const caseArt = { "feed-dealer-lead-qualification": NarrowingLines };
import { caseStudies, caseStudyDefinitions, getCaseStudy } from "@/lib/site/caseStudies";

const siteUrl = "https://parvejshah.com";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  const title = `${c.title} (${c.label}) | Minions.AI case study`;
  const description = `${c.summary} ${c.headline.value} ${c.headline.text}, ${c.period}.`;
  return {
    title,
    description,
    alternates: { canonical: `/case-studies/${c.slug}` },
    openGraph: { type: "article", url: `/case-studies/${c.slug}`, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const sameClient = c.sameClientAs ? getCaseStudy(c.sameClientAs) : null;
  const Art = caseArt[c.slug];
  const index = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.summary,
    url: `${siteUrl}/case-studies/${c.slug}`,
    inLanguage: "en",
    author: { "@type": "Person", name: "Parvej Shah", url: siteUrl },
    publisher: { "@type": "Organization", name: "Minions.AI", url: "https://www.getminions.ai" },
    about: { "@type": "Thing", name: `${c.label} voice agent, ${c.sector}` },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Case studies", item: `${siteUrl}/case-studies` },
      { "@type": "ListItem", position: 3, name: c.title, item: `${siteUrl}/case-studies/${c.slug}` },
    ],
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <section className="site-white">
        <div className="mx-auto max-w-[1180px] px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-[14px] text-[#56656a]">
              <Link href="/case-studies" className="hover:text-[#12242a]">
                Case studies
              </Link>
              <span aria-hidden="true"> / </span>
              <span>Case {c.number}</span>
            </nav>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CaseStudyLabel label={c.label} />
              <span className="text-[15px] text-[#56656a]">{c.sector}</span>
              <span className="text-[15px] text-[#56656a]">· {c.language}</span>
            </div>
            <h1 className="site-display mt-6 max-w-[900px] text-[44px] sm:text-[68px]">{c.title}</h1>
            <p className="site-sub mt-6 max-w-[640px] text-[19px] sm:text-[22px]">{c.summary}</p>
            {sameClient ? (
              <p className="mt-5 max-w-[640px] text-[15px] text-[#56656a]">
                Same client as{" "}
                <Link href={`/case-studies/${sameClient.slug}`} className="site-link">
                  case {sameClient.number}, {sameClient.title.toLowerCase()}
                </Link>
              </p>
            ) : null}
          </Reveal>
          {Art ? (
            <Reveal delay={80}>
              <Art className="mt-14 block h-[170px] w-full sm:mt-20 sm:h-[200px] lg:h-[240px]" />
            </Reveal>
          ) : null}
        </div>
      </section>

      <section className="site-black">
        <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 sm:py-24">
          <Reveal>
            <p className="site-eyebrow">The result</p>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <span className="site-num whitespace-nowrap text-[56px] sm:text-[88px]">{c.headline.value}</span>
              <span className="site-display text-[28px] sm:text-[40px]">{c.headline.text}</span>
            </p>
            <p className="mt-6 text-[15px] text-[#9fb1b4]">
              {c.period}. Source: {c.source}
            </p>
          </Reveal>
          {c.figures.length ? (
            <dl className="site-rule mt-12 grid grid-cols-2 gap-y-10 pt-10 lg:grid-cols-4">
              {c.figures.map((f, i) => (
                <div
                  key={f.label}
                  className={`flex flex-col pr-4 ${i === 0 ? "" : i % 2 ? "border-l border-[#2a3d43] pl-5 lg:pl-6" : "lg:border-l lg:border-[#2a3d43] lg:pl-6"}`}
                >
                  <dt className="order-2 mt-3 block max-w-[220px] text-[14px] leading-snug text-[#9fb1b4]">{f.label}</dt>
                  <dd className="site-num order-1 whitespace-nowrap text-[32px] sm:text-[40px]">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </section>

      <section className="site-white">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h2 className="site-display text-[34px] sm:text-[44px]">The problem</h2>
            <p className="site-prose mt-5">{c.problem}</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="site-display text-[34px] sm:text-[44px]">What we built</h2>
            <ul className="mt-6 border-t border-[#ddd6cb]">
              {c.built.map((item) => (
                <li key={item} className="flex gap-4 border-b border-[#ddd6cb] py-4 text-[17px] leading-relaxed text-[#2f3d41]">
                  <span aria-hidden="true" className="pt-0.5 text-[var(--site-accent)]">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {c.link ? (
              <a href={c.link.href} target="_blank" rel="noopener noreferrer" className="site-link mt-8 text-[16px]">
                {c.link.label}
              </a>
            ) : null}
          </Reveal>
        </div>
      </section>

      {c.showDefinitions ? (
        <section className="site-gray">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-20">
            <h2 className="site-display text-[28px] sm:text-[34px]">How we count</h2>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {caseStudyDefinitions.map((d) => (
                <div key={d.term}>
                  <dt className="text-[15px] font-semibold text-[#12242a]">{d.term}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-[#56656a]">{d.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 max-w-[760px] text-[14px] leading-relaxed text-[#56656a]">
              Counts include calls to numbers on the client's lists only. Test lists, our own test number and any number
              called 8 or more times are left out. Orders and sales are not included, because they need the client's own
              records.
            </p>
          </div>
        </section>
      ) : null}

      <section className={c.showDefinitions ? "site-white" : "site-gray"}>
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-8 px-5 py-20 sm:px-8">
          <div>
            <p className="site-eyebrow">Next case study</p>
            <Link
              href={`/case-studies/${next.slug}`}
              className="site-display mt-3 block text-[30px] hover:text-[var(--site-accent)] sm:text-[40px]"
            >
              {next.title}
            </Link>
          </div>
          <Link href="/#talk" className="site-btn">
            Book a call
          </Link>
        </div>
      </section>
    </main>
  );
}
