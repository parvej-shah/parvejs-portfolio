import { AnswerBlock, Goal, Hero, MinionsBand, UseCases, Work } from "../components/site/HomeSections";
import Voices from "../components/site/Voices";
import Writing from "../components/site/Writing";
import Talk from "../components/site/Talk";
import { getPublishedPosts, getPublishedProjects, getSection } from "@/lib/data/public";

export default async function Home() {
  const [testimonialsSection, projects, posts] = await Promise.all([
    getSection("testimonials"),
    getPublishedProjects(),
    getPublishedPosts(),
  ]);

  // Newest three posts by publish date; the list shows title and date only.
  const latestPosts = [...posts]
    .sort((a, b) => new Date(b.publishedAt ?? 0).getTime() - new Date(a.publishedAt ?? 0).getTime())
    .slice(0, 3);

  // Kept short on purpose: detail lives on /case-studies, /projects and /about.
  return (
    <main id="main">
      <Hero />
      <MinionsBand />
      <AnswerBlock />
      <UseCases />
      <Work projects={projects} />
      <Voices items={testimonialsSection?.items ?? []} compact />
      <Goal />
      <Writing posts={latestPosts} tone="white" />
      <Talk tone="gray" />
    </main>
  );
}
