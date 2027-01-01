import { getPublishedPosts, getSection } from "@/lib/data/public";
import { NextResponse } from "next/server";

export const dynamic = "force-static";

type PublishedPost = Awaited<ReturnType<typeof getPublishedPosts>>[number];
export const revalidate = 86400; // 24 hours

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}


// Minimal, safe Markdown-to-HTML for full-text RSS. Post content is Markdown
// (rendered with react-markdown on the site); syndicators need HTML in
// content:encoded plus a canonical back-pointer to the original post.
function inlineHtml(text: string): string {
  return escapeXml(text)
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function markdownToHtml(markdown: string): string {
  const blocks: string[] = [];
  let list: string[] = [];
  const flushList = () => {
    if (list.length) blocks.push(`<ul>${list.map((item) => `<li>${inlineHtml(item)}</li>`).join("")}</ul>`);
    list = [];
  };
  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) { flushList(); continue; }
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    const bullet = line.match(/^[-*]\s+(.*)$/);
    if (heading) {
      flushList();
      const level = Math.min(heading[1].length + 1, 6);
      blocks.push(`<h${level}>${inlineHtml(heading[2])}</h${level}>`);
    } else if (bullet) {
      list.push(bullet[1]);
    } else {
      flushList();
      blocks.push(`<p>${inlineHtml(line)}</p>`);
    }
  }
  flushList();
  return blocks.join("\n");
}

function cdata(text: string): string {
  return `<![CDATA[${text.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;
}

export async function GET() {
  const [seoSection, posts] = await Promise.all([
    getSection("seo"),
    getPublishedPosts(),
  ]);

  const siteUrl = seoSection?.siteUrl || "https://parvejshah.com";
  const blogTitle = "Parvej Shah — Engineering & Architecture Blog";
  const blogDescription =
    "Technical deep dives on Next.js App Router, real-time telephony voice AI pipelines, deterministic multi-agent state machines, and high-concurrency backend architectures.";

  const itemsXml = posts
    .map((post: PublishedPost) => {
      const postUrl = `${siteUrl}/blog/${post.slug}`;
      const pubDate = post.publishedAt
        ? new Date(post.publishedAt).toUTCString()
        : new Date(post.createdAt).toUTCString();

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      <content:encoded>${cdata(`${markdownToHtml(post.content ?? "")}\n<p>Originally published at <a href="${postUrl}">${postUrl}</a>.</p>`)}</content:encoded>
      <pubDate>${pubDate}</pubDate>
      <author>hello@getminions.ai (Parvej Shah)</author>
      ${post.coverImage ? `<enclosure url="${post.coverImage.url.startsWith("http") ? post.coverImage.url : `${siteUrl}${post.coverImage.url}`}" length="0" type="image/png" />` : ""}
    </item>`;
    })
    .join("\n");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(blogTitle)}</title>
    <link>${siteUrl}/blog</link>
    <description>${escapeXml(blogDescription)}</description>
    <language>en-US</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${siteUrl}/og.jpg</url>
      <title>${escapeXml(blogTitle)}</title>
      <link>${siteUrl}</link>
    </image>
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rssFeed, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
