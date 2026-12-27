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
      <footer className="site-gray border-t border-[#d2d2d7] text-[12px] leading-[1.6] text-[#6e6e73]">
        <div className="mx-auto max-w-[1024px] px-5 pb-10 pt-8">
          <ol className="space-y-2 border-b border-[#d2d2d7] pb-6">
            {footnotes.map((note) => (
              <li key={note.id} id={`note-${note.id}`} className="flex gap-1.5">
                <span className="tabular-nums">{note.id}.</span>
                <span>{note.text}</span>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-6 pt-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <p className="font-semibold text-[#1d1d1f]">{person.name}</p>
              <p>{person.role} · {person.location}</p>
              <a href={`mailto:${person.email}`} className="hover:underline">
                {person.email}
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#talk" className="hover:underline">
                  Contact
                </Link>
              </li>
              {social.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="pt-6">Copyright © {new Date().getFullYear()} {person.name}. All rights reserved.</p>
        </div>
      </footer>
    </FooterGate>
  );
}
