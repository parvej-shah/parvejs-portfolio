import { AboutShort, Hero, MinionsPanel, Problem, Proof, Work } from "../components/site/HomeSections";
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

  // Sections alternate white and gray; the background change is the separator.
  return (
    <main id="top">
      <Hero />
      <Problem />
      <MinionsPanel />
      <Proof />
      <Work projects={projects} />
      <Voices items={testimonialsSection?.items ?? []} />
      <Writing posts={latestPosts} />
      <AboutShort />
      <Talk />
    </main>
  );
}
