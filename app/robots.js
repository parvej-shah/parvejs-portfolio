import { getSection } from "@/lib/data/public";

const defaultSiteUrl = "https://parvejshah.com";

export default async function robots() {
  const seo = await getSection("seo");
  const siteUrl = seo?.siteUrl || defaultSiteUrl;

  // Previews must stay out of search indexes; production stays indexable.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  const aiCrawlers = ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "CCBot", "Applebot"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/login"] },
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/", disallow: ["/admin", "/api/", "/login"] })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
