import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import portrait from "@/assets/images/banner-cutout.webp";
import { aboutFull, person, purpose, values } from "@/lib/site/content";

const title = "About | Parvej Shah";
const description = person.linkedinHeadline;

export const metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", url: "/about", title, description, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
};

export default function AboutPage() {
  const [belief, ...body] = aboutFull;

  return (
    <main>
      <section className="site-white">
        <div className="mx-auto max-w-[1024px] px-5 pb-20 pt-20 sm:pb-28 sm:pt-28">
          <div className="grid items-end gap-12 md:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <p className="site-eyebrow">About</p>
              <h1 className="site-display mt-4 text-[44px] sm:text-[64px]">{belief}</h1>
              <p className="site-sub mt-6 max-w-[560px] text-[19px] sm:text-[21px]">{person.linkedinHeadline}</p>
            </Reveal>
            <Reveal delay={80} className="mx-auto w-full max-w-[320px]">
              <div className="overflow-hidden rounded-[28px] bg-[#f5f5f7]">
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
        <div className="mx-auto max-w-[1024px] px-5 py-24 text-center sm:py-32">
          <Reveal>
            <p className="site-eyebrow">Why Minions.AI exists</p>
            <h2 className="site-display mx-auto mt-4 max-w-[820px] text-[36px] sm:text-[56px]">{purpose.statement}</h2>
            <p className="site-sub mx-auto mt-6 max-w-[560px] text-[19px] sm:text-[21px]">{purpose.ambition}</p>
          </Reveal>
        </div>
      </section>

      <section className="site-gray">
        <div className="mx-auto max-w-[1024px] px-5 py-24 sm:py-32">
          <Reveal className="text-center">
            <p className="site-eyebrow">How we work</p>
            <h2 className="site-display mt-3 text-[40px] sm:text-[56px]">Five values.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.name} delay={i * 50} className="site-tile p-8">
                <h3 className="text-[24px] font-semibold tracking-tight text-[#1d1d1f]">{value.name}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-[#6e6e73]">{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="site-white">
        <div className="mx-auto max-w-[720px] px-5 py-24 sm:py-32">
          <Reveal>
            <p className="site-eyebrow">Experience</p>
            <dl className="mt-6 divide-y divide-[#d2d2d7] border-y border-[#d2d2d7]">
              <div className="flex flex-col gap-1 py-5 sm:flex-row sm:justify-between">
                <dt className="text-[19px] font-semibold text-[#1d1d1f]">Founder, Minions.AI</dt>
                <dd className="text-[17px] text-[#6e6e73]">2025 to present</dd>
              </div>
              <div className="flex flex-col gap-1 py-5 sm:flex-row sm:justify-between">
                <dt className="text-[19px] font-semibold text-[#1d1d1f]">Software Engineering, IIT, University of Dhaka</dt>
                <dd className="text-[17px] text-[#6e6e73]">Education</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[17px]">
              <Link href="/projects" className="site-link">See the work</Link>
              <Link href="/#talk" className="site-link">Book a call</Link>
              <a href="https://www.linkedin.com/in/parvej-shah" target="_blank" rel="noopener noreferrer" className="site-link">
                LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
