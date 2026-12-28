import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { getPublishedProjects } from "@/lib/data/public";
import { workPanels } from "@/lib/site/content";

const projectsTitle = "Work — shipped products by Parvej Shah, founder of Minions.AI";
const projectsDescription =
  "Products Parvej Shah built for education, commerce, research and workforce clients, before and alongside Minions.AI.";

export const metadata: Metadata = {
  title: projectsTitle,
  description: projectsDescription,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    url: "/projects",
    title: projectsTitle,
    description: projectsDescription,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: projectsTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: projectsTitle,
    description: projectsDescription,
    images: ["/og.jpg"],
  },
};

// Pull a short, plain-text proof line from a project's markdown `results` field.
function proofLine(results: string | null): string | null {
  if (!results) return null;
  const firstLine = results
    .split("\n")
    .map((line) => line.replace(/^[#>\-*\s]+/, "").trim())
    .find((line) => line.length > 0);
  if (!firstLine) return null;
  const sentence = firstLine.split(/(?<=[.!?])\s/)[0];
  return sentence.length > 120 ? `${sentence.slice(0, 117)}…` : sentence;
}

export default async function ProjectsPage() {
  const projects = (await getPublishedProjects()).filter((p) => p.slug !== "minions-ai");
  const lines = new Map(workPanels.map((panel) => [panel.slug, panel.line]));

  return (
    <main id="main">
      <section className="site-white">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 pb-12 pt-20 sm:pb-16 sm:pt-28">
          <Reveal>
            <p className="site-eyebrow">Work</p>
            <h1 className="site-display mt-4 text-[44px] sm:text-[64px]">Built for real <em>businesses.</em></h1>
            <p className="site-sub mt-5 max-w-[640px] text-[19px] sm:text-[21px]">
              Products I built for schools, shops, researchers and my own team, with what each one changed. The
              Minions.AI voice agents have their own <Link href="/case-studies" className="site-link">case studies</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="site-white">
        <div className="mx-auto max-w-[1180px] px-5 pb-24 sm:px-8 sm:pb-32">
          {projects.length === 0 ? (
            <p className="text-[17px] text-[#56656a]">No published projects yet.</p>
          ) : null}
          <ol className="border-b border-[#ddd6cb]">
            {projects.map((project, index) => {
              const image = project.gallery[0] ?? null;
              const line = lines.get(project.slug) || project.outcome || proofLine(project.results);
              return (
                <Reveal key={project.id} as="li" delay={(index % 3) * 50} className="border-t border-[#ddd6cb]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group grid gap-5 py-8 sm:grid-cols-[56px_1fr_280px] sm:gap-8 sm:py-10"
                  >
                    <span className="site-num text-[20px] text-[#56656a] sm:pt-4">{String(index + 1).padStart(2, "0")}</span>
                    <span className="block">
                      <span className="block text-[13px] text-[#56656a]">{project.client || "Independent product"}</span>
                      <span className="site-display mt-1 block text-[34px] transition-colors group-hover:text-[var(--site-accent)] sm:text-[44px]">
                        {project.title}
                      </span>
                      {line ? (
                        <span className="mt-2 block max-w-[580px] text-[16px] leading-relaxed text-[#56656a] sm:text-[17px]">{line}</span>
                      ) : null}
                      <span className="site-link mt-4 text-[15px]">Read case study</span>
                    </span>
                    {image ? (
                      <span className="relative block aspect-[16/10] overflow-hidden rounded-[10px] border border-[#ddd6cb] bg-[#f3efe8]">
                        <Image
                          src={image.url}
                          alt={image.alt || project.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 280px"
                          className="object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          priority={index < 2}
                        />
                      </span>
                    ) : (
                      <span className="hidden sm:block" />
                    )}
                  </Link>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="site-gray">
        <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8">
          <Reveal>
            <h2 className="site-display text-[36px] sm:text-[48px]">Have calls your team can't keep up with?</h2>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[17px]">
              <Link href="/#talk" className="site-btn">Book a call</Link>
              <a href="https://www.getminions.ai" target="_blank" rel="noopener noreferrer" className="site-link">
                Visit getminions.ai
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
