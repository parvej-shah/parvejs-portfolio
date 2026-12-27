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
      <div className="mx-auto max-w-[1024px] px-5 py-24 sm:py-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="site-eyebrow">Writing</p>
            <h2 className="site-display mt-3 text-[40px] sm:text-[56px]">What I'm learning.</h2>
          </div>
          <Link href="/blog" className="site-link text-[17px]">
            All writing
          </Link>
        </Reveal>
        <ul className="mt-12 divide-y divide-[#d2d2d7] border-y border-[#d2d2d7]">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 50}>
              <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <span className="text-[21px] font-semibold leading-snug tracking-tight text-[#1d1d1f] group-hover:text-[var(--site-accent)] sm:text-[24px]">
                  {post.title}
                </span>
                <span className="shrink-0 text-[15px] text-[#6e6e73]">{formatDate(post.publishedAt)}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
