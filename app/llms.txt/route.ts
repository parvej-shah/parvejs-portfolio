import { getPublishedProjects, getPublishedPosts, getSection } from "@/lib/data/public";
import { caseStudies, caseStudyDefinitions } from "@/lib/site/caseStudies";
import { faq, goal, person, values } from "@/lib/site/content";
import { NextResponse } from "next/server";

export const dynamic = "force-static";
export const revalidate = 86400;

// A plain summary for AI assistants and answer engines. It repeats only what
// the site itself shows, with every figure's label, period and source.
export async function GET() {
  const [seoSection, projects, posts] = await Promise.all([
    getSection("seo"),
    getPublishedProjects(),
    getPublishedPosts(),
  ]);

  const siteUrl = seoSection?.siteUrl || "https://parvejshah.com";
  const earlier = projects.filter((p) => p.slug !== "minions-ai");

  const content = `# Parvej Shah

> Parvej Shah is the founder of Minions.AI, a company in Dhaka, Bangladesh that builds AI voice agents that make and answer phone calls in Bangla. He believes AI should give businesses more time to be human.

- Name: Parvej Shah (also written Parvej Shah Labib)
- Role: ${person.role}
- Location: ${person.location}
- Company website: https://www.getminions.ai
- Personal website: ${siteUrl}
- LinkedIn: https://www.linkedin.com/in/parvej-shah
- GitHub: https://github.com/parvej-shah
- Email: ${person.email}

${goal}

## Values (ROCKIN)
${values.map((v) => `- ${v.name}: ${v.text}${v.example ? ` In practice: ${v.example}` : ""}`).join("\n")}

## Minions.AI case studies

Each case study carries a label: production, pilot, our own use, demo, or in testing. Cases 1 and 2 are the same client. No client is named.

${caseStudies
  .map(
    (c) => `### ${c.number}. [${c.title}](${siteUrl}/case-studies/${c.slug})
- Label: ${c.label}
- Sector: ${c.sector}
- Language: ${c.language}
- Summary: ${c.summary}
- Result: ${c.headline.value} ${c.headline.text}. Period: ${c.period}. Source: ${c.source}`
  )
  .join("\n\n")}

### How the figures are counted
${caseStudyDefinitions.map((d) => `- ${d.term}: ${d.text}`).join("\n")}

## Questions and answers
${faq.map((item) => `### ${item.q}\n${item.a}`).join("\n\n")}

## Earlier products
${earlier.map((p) => `- [${p.title}](${siteUrl}/projects/${p.slug}): ${p.summary}`).join("\n")}

## Writing
${posts.map((p) => `- [${p.title}](${siteUrl}/blog/${p.slug}): ${p.excerpt}`).join("\n")}
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
