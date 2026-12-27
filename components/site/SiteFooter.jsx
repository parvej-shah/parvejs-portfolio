import Link from "next/link";
import { getSection } from "@/lib/data/public";
import { footnotes, nav, person, talk } from "@/lib/site/content";
import FooterHills from "./FooterHills";
import FooterGate from "./FooterGate";

const defaultSocial = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/parvej-shah" },
  { label: "GitHub", href: "https://github.com/parvej-shah" },
];

export default async function SiteFooter() {
  const socialSection = await getSection("social");
  const social = (socialSection?.links?.length ? socialSection.links : defaultSocial).map((link) => ({
    label: link.label === "Github" ? "GitHub" : link.label,
    href: link.href,
  }));

  return (
    <FooterGate>
      {/* Layout and art follow the footer on getminions.ai/bangla: a closing line
          and one button over the hills, then an ink bar with the links. */}
      <footer className="flex min-h-[max(38rem,min(36vw+17rem,100svh-4rem))] flex-col bg-[#fbfaf7]">
        {/* The hills sit in this part, above the bar, so a taller bar on a
            phone never hides them. */}
        <div className="relative isolate flex min-h-[32rem] flex-1 flex-col overflow-hidden sm:min-h-[max(30rem,calc(45.8vw+9rem))]">
        <FooterHills />
        <div className="mx-auto w-full max-w-[1180px] px-5 pt-16 text-center sm:px-8 sm:pt-20">
          <p className="site-display text-[44px] sm:text-[64px]">
            More time to be <em>human.</em>
          </p>
          <p className="mx-auto mt-4 max-w-[560px] text-balance text-[18px] text-[#12242a]/75 sm:text-[20px]">{talk.sub}</p>
          <a
            href="/#talk"
            className="mt-7 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#ffffff] py-2 pl-2 pr-6 text-[18px] font-semibold text-[#12242a] shadow-lg transition-transform duration-150 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0e5c63] active:scale-[0.98]"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-[#12242a] text-[#ffffff]">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </span>
            Book a call
          </a>
        </div>
        </div>

        {/* The bar has its own ink background, which blends into the bottom of
            the hills, so its text keeps full contrast on every screen size. */}
        <div className="-mt-px w-full bg-[#12242a]">
        <div className="mx-auto w-full max-w-[1180px] px-5 pb-6 pt-2 text-[#ffffff] sm:px-8">
          <div className="flex flex-col gap-x-8 md:flex-row md:items-center">
            <Link href="/" className="site-display flex min-h-[44px] items-center text-[26px] !text-[#ffffff] md:mr-auto">
              Parvej Shah
            </Link>
            <span className="flex min-h-[44px] items-center text-[15px] text-[#ffffff]/85">{person.location}</span>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-7 text-[15px]">
              {[...nav, ...social.map((s) => ({ label: s.label, href: s.href, external: true }))].map((item) =>
                item.external ? (
                  <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] min-w-[44px] items-center text-[#ffffff]/85 hover:text-[#ffffff]">
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.href} href={item.href} className="flex min-h-[44px] min-w-[44px] items-center text-[#ffffff]/85 hover:text-[#ffffff]">
                    {item.label}
                  </Link>
                )
              )}
              <a href={`mailto:${person.email}`} className="flex min-h-[44px] items-center text-[#ffffff]/85 hover:text-[#ffffff]">
                Email
              </a>
            </nav>
          </div>
          <ol className="mt-3 space-y-1 text-[12px] leading-relaxed text-[#ffffff]/70">
            {footnotes.map((note) => (
              <li key={note.id} id={`note-${note.id}`} className="flex gap-1.5">
                <span className="tabular-nums">{note.id}.</span>
                <span>{note.text}</span>
              </li>
            ))}
            <li>© {new Date().getFullYear()} {person.name}</li>
          </ol>
        </div>
        </div>
      </footer>
    </FooterGate>
  );
}
