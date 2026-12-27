import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import portrait from "@/assets/images/banner-cutout.webp";
import Voices from "@/components/site/Voices";
import { getSection } from "@/lib/data/public";
import { aboutFull, faq, person, purpose, values } from "@/lib/site/content";

const title = "About Parvej Shah, founder of Minions.AI";
const description =
  "Parvej Shah is the founder of Minions.AI in Dhaka, Bangladesh. He believes AI should give businesses more time to be human, and builds Bangla AI voice agents to do it.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", url: "/about", title, description, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
};

export default async function AboutPage() {
  const [belief, ...body] = aboutFull;
  const testimonials = await getSection("testimonials");
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="site-white">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 pb-20 pt-20 sm:pb-28 sm:pt-28">
          <div className="grid items-end gap-12 md:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <p className="site-eyebrow">About</p>
              <h1 className="site-display mt-4 text-[44px] sm:text-[64px]">
                {belief.replace(/human\.$/, "")}
                <em>human.</em>
              </h1>
              <p className="site-sub mt-6 max-w-[560px] text-[19px] sm:text-[21px]">{person.linkedinHeadline}</p>
            </Reveal>
            <Reveal delay={80} className="mx-auto w-full max-w-[320px]">
              <div className="overflow-hidden rounded-t-[160px] bg-[#e9e1d4] pt-8">
                <Image src={portrait} alt="Parvej Shah" sizes="320px" className="h-auto w-full" placeholder="blur" priority />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="site-gray">
        <div className="mx-auto max-w-[720px] px-5 py-24 sm:py-32">
          <Reveal className="site-prose text-[21px]">
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="site-white">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 py-24 sm:py-32">
          <Reveal>
            <p className="site-eyebrow">Why Minions.AI exists</p>
            <h2 className="site-display mt-4 max-w-[820px] text-[36px] sm:text-[56px]">{purpose.statement}</h2>
            <p className="site-sub mt-6 max-w-[560px] text-[19px] sm:text-[21px]">{purpose.why}</p>
            <p className="mt-4 max-w-[560px] text-[17px] text-[#12242a]">{purpose.ambition}</p>
          </Reveal>
        </div>
      </section>

      <section className="site-gray">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 py-24 sm:py-32">
          <Reveal>
            <p className="site-eyebrow">Our values</p>
            <h2
              className="site-display mt-3 text-[56px] tracking-[0.06em] sm:text-[88px]"
              aria-label="ROCKIN: Respect, Ownership, Client centricity, Kaizen, Integrity"
            >
              <span aria-hidden="true">
                ROCK<span className="text-[var(--site-accent)]">IN</span>
              </span>
            </h2>
          </Reveal>
          {/* Five cards: three across, then two wider ones, so no row has a gap. */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {values.map((value, i) => (
              <Reveal
                key={value.name}
                delay={i * 50}
                className={`site-tile p-8 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:col-span-2 lg:col-span-3" : ""}`}
              >
                <h3 className="site-display text-[32px]">
                  <span className="text-[var(--site-accent)]">{value.name.slice(0, value.initial.length)}</span>
                  {value.name.slice(value.initial.length)}
                </h3>
                <p className="mt-2 text-[17px] leading-relaxed text-[#56656a]">{value.text}</p>
                {value.example ? (
                  <p className="mt-5 border-t border-[#ddd6cb] pt-4 text-[15px] leading-relaxed text-[#12242a]">
                    <span className="font-semibold text-[var(--site-accent)]">In practice: </span>
                    {value.example}
                  </p>
                ) : null}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="site-white">
        <div className="mx-auto max-w-[720px] px-5 py-24 sm:py-32">
          <Reveal>
            <p className="site-eyebrow">Experience</p>
            <dl className="mt-6 divide-y divide-[#ddd6cb] border-y border-[#ddd6cb]">
              <div className="flex flex-col gap-1 py-5 sm:flex-row sm:justify-between">
                <dt className="site-display text-[26px]">Founder, Minions.AI</dt>
                <dd className="text-[17px] text-[#56656a]">2025 to present</dd>
              </div>
              <div className="flex flex-col gap-1 py-5 sm:flex-row sm:justify-between">
                <dt className="site-display text-[26px]">Software Engineering, IIT, University of Dhaka</dt>
                <dd className="text-[17px] text-[#56656a]">Education</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[17px]">
              <Link href="/case-studies" className="site-link">Read the case studies</Link>
              <Link href="/projects" className="site-link">See the work</Link>
              <Link href="/#talk" className="site-link">Book a call</Link>
              <a href="https://www.linkedin.com/in/parvej-shah" target="_blank" rel="noopener noreferrer" className="site-link">
                LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <Voices items={testimonials?.items ?? []} tone="gray" />

      <section className="site-white" id="faq">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="site-display text-[40px] sm:text-[52px]">Questions people ask</h2>
          <dl className="border-t border-[#ddd6cb]">
            {faq.map((item) => (
              <div key={item.q} className="border-b border-[#ddd6cb] py-6">
                <dt className="site-display text-[24px] sm:text-[28px]">{item.q}</dt>
                <dd className="mt-2 text-[17px] leading-relaxed text-[#2f3d41]">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
