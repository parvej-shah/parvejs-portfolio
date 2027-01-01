import { getPublishedPosts, getPublishedProjects, getSection } from "@/lib/data/public";
import { caseStudies, caseStudyDefinitions } from "@/lib/site/caseStudies";
import { bio100, faq, goal, person, values } from "@/lib/site/content";
import { NextResponse } from "next/server";

export const dynamic = "force-static";

type PublishedPost = Awaited<ReturnType<typeof getPublishedPosts>>[number];
type PublishedProject = Awaited<ReturnType<typeof getPublishedProjects>>[number];
export const revalidate = 86400;

// Full-text companion to /llms.txt for AI assistants and answer engines.
// Everything here repeats what parvejshah.com already publishes, with each
// figure's label, period and source; blog posts carry their canonical URL.
export async function GET() {
  const [seoSection, projects, posts] = await Promise.all([
    getSection("seo"),
    getPublishedProjects(),
    getPublishedPosts(),
  ]);

  const siteUrl = seoSection?.siteUrl || "https://parvejshah.com";
  const earlier = projects.filter((p: PublishedProject) => p.slug !== "minions-ai");

  const content = `# Parvej Shah — full text

> ${bio100}

- Name: Parvej Shah (also written Parvej Shah Labib)
- Role: ${person.role}
- Location: ${person.location}
- Company website: https://www.getminions.ai
- Personal website: ${siteUrl}
- LinkedIn: https://www.linkedin.com/in/parvejshah/
- GitHub: https://github.com/parvej-shah
- DEV: https://dev.to/parvejshah
- Medium: https://parvejshah.medium.com/
- Product Hunt: https://www.producthunt.com/@parvejshah
- Hashnode: https://hashnode.com/@parvejshah
- Peerlist: https://peerlist.io/parvejshah
- YouTube: https://www.youtube.com/@parvejshahlabib
- Brand facts (JSON): ${siteUrl}/brand-facts.json
- Email: ${person.email}

${goal}

## Values (ROCKIN)
${values.map((v) => `- ${v.name}: ${v.text}`).join("\n")}

## Minions.AI case studies

Each case study carries a label: production, pilot, our own use, demo, or in testing. Cases 1 and 2 are the same client.

Definitions:
${caseStudyDefinitions.map((d) => `- ${d.term}: ${d.text}`).join("\n")}

${caseStudies
  .map((c) => {
    const figures = c.figures.length
      ? `\nFigures:\n${c.figures.map((f) => `- ${f.label}: ${f.value}`).join("\n")}`
      : "";
    const longform = c.longform
      ? `\n\n### ${c.longform.answerQuestion}\n${c.longform.answer}\n${c.longform.sections
          .map((section) => `\n#### ${section.heading}\n${section.paragraphs.join("\n\n")}`)
          .join("\n")}\n${c.longform.faq.map((item) => `\n#### ${item.q}\n${item.a}`).join("\n")}`
      : "";
    return `### ${c.number}. [${c.title}](${siteUrl}/case-studies/${c.slug})
- Label: ${c.label}
- Sector: ${c.sector}
- Language: ${c.language}
- Summary: ${c.summary}
- Problem: ${c.problem}
- Result: ${c.headline.value} ${c.headline.text}. Period: ${c.period}. Source: ${c.source}${figures}
- What was built:
${c.built.map((item) => `  - ${item}`).join("\n")}${longform}`;
  })
  .join("\n\n")}

## Questions and answers
${faq.map((item) => `### ${item.q}\n${item.a}`).join("\n\n")}

## Earlier products
${earlier.map((p: PublishedProject) => `- [${p.title}](${siteUrl}/projects/${p.slug}): ${p.summary}`).join("\n")}

## Writing (full text)

${posts
  .map(
    (p: PublishedPost) => `### ${p.title}
Canonical: ${siteUrl}/blog/${p.slug}

${p.content}`
  )
  .join("\n\n---\n\n")}
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
