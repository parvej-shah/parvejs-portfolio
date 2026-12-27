import Link from "next/link";
import { Reveal } from "./Panel";

function formatDate(date) {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(new Date(date));
}

export default function Writing({ posts = [], tone = "white" }) {
  if (!posts.length) return null;
  return (
    <section className={tone === "gray" ? "site-gray" : "site-white"} id="writing">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="site-eyebrow">Writing</p>
            <h2 className="site-display mt-3 text-[40px] sm:text-[56px]">What I'm <em>learning.</em></h2>
          </div>
          <Link href="/blog" className="site-link text-[17px]">
            All writing
          </Link>
        </Reveal>
        <ul className="mt-12 divide-y divide-[#ddd6cb] border-y border-[#ddd6cb]">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 50}>
              <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <span className="site-display text-[26px] !leading-[1.15] transition-colors group-hover:text-[var(--site-accent)] sm:text-[32px]">
                  {post.title}
                </span>
                <span className="shrink-0 text-[15px] text-[#56656a]">{formatDate(post.publishedAt)}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
