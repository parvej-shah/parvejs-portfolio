import Link from "next/link";
import { getSection } from "@/lib/data/public";
import { footnotes, nav, person } from "@/lib/site/content";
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
      <footer className="site-black text-[14px] leading-[1.6] text-[#9fb1b4]">
        <div className="mx-auto max-w-[1180px] px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="site-display text-[40px] sm:text-[56px]">
                More time to be <em className="!text-[#9fd6d2]">human.</em>
              </p>
              <a href={`mailto:${person.email}`} className="site-link mt-6 text-[16px]">
                {person.email}
              </a>
            </div>
            <div className="grid grid-cols-2 gap-8 text-[15px]">
              <ul className="space-y-2">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[#f3efe8] hover:text-[#9fd6d2]">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/#talk" className="text-[#f3efe8] hover:text-[#9fd6d2]">
                    Contact
                  </Link>
                </li>
              </ul>
              <ul className="space-y-2">
                {social.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-[#f3efe8] hover:text-[#9fd6d2]">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="pt-2">{person.role}</li>
                <li>{person.location}</li>
              </ul>
            </div>
          </div>

          <ol className="site-rule mt-16 space-y-1.5 pt-6 text-[12px]">
            {footnotes.map((note) => (
              <li key={note.id} id={`note-${note.id}`} className="flex gap-1.5">
                <span className="tabular-nums">{note.id}.</span>
                <span>{note.text}</span>
              </li>
            ))}
          </ol>

          <p className="pt-6 text-[12px]">© {new Date().getFullYear()} {person.name}</p>
        </div>
      </footer>
    </FooterGate>
  );
}
