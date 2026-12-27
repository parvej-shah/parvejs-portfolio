import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import MarkdownExcerpt from "@/components/MarkdownExcerpt";
import { getPublishedPosts } from "@/lib/data/public";
import { getReadingStats } from "@/lib/markdown";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Writing | Parvej Shah",
  description:
    "Notes from building Minions.AI: voice AI, the systems behind it, and lessons from shipping real products.",
  alternates: { canonical: "/blog" },
};

function formatDate(date: Date | null | undefined) {
  if (!date) return "Recently published";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export default async function BlogPage() {
  const posts = [...(await getPublishedPosts())].sort(
    (a, b) => new Date(b.publishedAt ?? 0).getTime() - new Date(a.publishedAt ?? 0).getTime()
  );

  return (
    <main>
      <section className="site-white">
        <div className="mx-auto max-w-[760px] px-5 pb-12 pt-20 sm:pt-28">
          <Reveal>
            <p className="site-eyebrow">Writing</p>
            <h1 className="site-display mt-4 text-[44px] sm:text-[64px]">What I'm learning.</h1>
            <p className="site-sub mt-5 text-[19px] sm:text-[21px]">
              Notes from building Minions.AI: voice AI, the systems behind it, and what shipping real products teaches you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="site-white pb-28">
        <div className="mx-auto max-w-[760px] px-5">
          {posts.length === 0 ? <p className="text-[17px] text-[#6e6e73]">No published posts yet.</p> : null}
          <ul className="divide-y divide-[#d2d2d7] border-y border-[#d2d2d7]">
            {posts.map((post, index) => (
              <Reveal as="li" key={post.id} delay={Math.min(index, 4) * 40}>
                <Link href={`/blog/${post.slug}`} className="group block py-8">
                  <p className="text-[14px] text-[#6e6e73]">
                    {formatDate(post.publishedAt)} · {getReadingStats(post.content).text}
                  </p>
                  <h2 className="mt-2 text-[24px] font-semibold leading-snug tracking-tight text-[#1d1d1f] group-hover:text-[var(--site-accent)] sm:text-[28px]">
                    {post.title}
                  </h2>
                  <MarkdownExcerpt className="mt-2 text-[17px] leading-relaxed text-[#6e6e73]">{post.excerpt}</MarkdownExcerpt>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
