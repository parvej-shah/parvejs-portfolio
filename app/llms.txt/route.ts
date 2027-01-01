import { getPublishedProjects, getPublishedPosts, getSection } from "@/lib/data/public";
import { caseStudies } from "@/lib/site/caseStudies";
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

> Parvej Shah — Founder at Minions.AI | Building AI voice agents to give businesses more time, better opportunities and the freedom to grow. Based in Dhaka, Bangladesh. He believes AI should give businesses more time to be human.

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
- Full text for AI assistants: ${siteUrl}/llms-full.txt
- Brand facts (JSON): ${siteUrl}/brand-facts.json
- Email: ${person.email}

${goal}

## Values (ROCKIN)
${values.map((v) => `- ${v.name}: ${v.text}`).join("\n")}

## Keywords and entities
Parvej Shah, Minions.AI, AI voice agent, voice AI Bangladesh, AI receptionist, dealer lead qualification, missed call recovery, Retell AI developer, Dubai real estate AI, speed-to-lead, Priya (Minions.AI voice agent).

## Minions.AI case studies

Each case study carries a label: production, pilot, our own use, demo, or in testing. Cases 1 and 2 are the same client.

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
