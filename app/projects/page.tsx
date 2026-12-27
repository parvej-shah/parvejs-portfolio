import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { getPublishedProjects } from "@/lib/data/public";
import { workPanels } from "@/lib/site/content";

const projectsTitle = "Work | Parvej Shah";
const projectsDescription =
  "Products Parvej Shah has built: Minions.AI voice agents and the systems behind them, plus platforms for education, workforce and commerce clients.";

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
  const projects = await getPublishedProjects();
  const lines = new Map(workPanels.map((panel) => [panel.slug, panel.line]));

  return (
    <main>
      <section className="site-white">
        <div className="mx-auto max-w-[1024px] px-5 pb-16 pt-20 text-center sm:pb-20 sm:pt-28">
          <Reveal>
            <p className="site-eyebrow">Work</p>
            <h1 className="site-display mt-4 text-[44px] sm:text-[64px]">Built for real businesses.</h1>
            <p className="site-sub mx-auto mt-5 max-w-[640px] text-[19px] sm:text-[21px]">
              I build Bangla voice agents and the systems behind them, from phone calls to CRM updates. Here is the work,
              with what each project actually changed.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="site-gray">
        <div className="mx-auto grid max-w-[1024px] gap-4 px-5 py-20 sm:grid-cols-2 sm:py-24">
          {projects.length === 0 ? (
            <p className="text-center text-[17px] text-[#6e6e73] sm:col-span-2">No published projects yet.</p>
          ) : null}
          {projects.map((project, index) => {
            const image = project.gallery[0] ?? null;
            const line = lines.get(project.slug) || project.outcome || proofLine(project.results);
            return (
              <Reveal
                key={project.id}
                as="article"
                delay={(index % 2) * 60}
                className="site-tile group flex flex-col overflow-hidden"
              >
                <Link href={`/projects/${project.slug}`} className="flex flex-1 flex-col">
                  <div className="p-8 pb-6">
                    <p className="text-[13px] text-[#6e6e73]">{project.client || "Independent product"}</p>
                    <h2 className="mt-1 text-[28px] font-semibold leading-tight tracking-tight text-[#1d1d1f]">
                      {project.title}
                    </h2>
                    {line ? <p className="mt-3 text-[17px] leading-snug text-[#6e6e73]">{line}</p> : null}
                    <span className="site-link mt-4 text-[17px]">Read case study</span>
                  </div>
                  <div className="relative mt-auto aspect-[16/10] overflow-hidden bg-[#f5f5f7]">
                    {image ? (
                      <Image
                        src={image.url}
                        alt={image.alt || project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 500px"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        priority={index < 2}
                      />
                    ) : null}
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="site-white">
        <div className="mx-auto max-w-[720px] px-5 py-24 text-center">
          <Reveal>
            <h2 className="site-display text-[36px] sm:text-[48px]">Have calls your team can't keep up with?</h2>
            <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[17px]">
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
