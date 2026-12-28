import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import MarkdownExcerpt from "@/components/MarkdownExcerpt";
import { getPostBySlug, getPublishedPosts, getSection } from "@/lib/data/public";
import { getReadingStats, markdownRemarkPlugins } from "@/lib/markdown";
import Mermaid from "@/components/Mermaid";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const defaultSiteUrl = "https://parvejshah.com";

function formatDate(date: Date | null | undefined) {
  if (!date) return "Recently published";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

const postMetaTitleMap: Record<string, string> = {
  "rapid-software-development-user-experience": "Rapid Software Development, AI, and the Rising UX Bar",
};

const postKeywordsMap: Record<string, string[]> = {
  "rapid-software-development-user-experience": [
    "rapid software development",
    "AI-assisted development",
    "rapid prototyping",
    "user experience",
    "software usability",
    "Agile development",
    "UX in software development",
  ],
  "architecting-sub-18s-voice-ai-pipelines": [
    "voice AI latency",
    "Retell AI",
    "n8n workflow caching",
    "Gemini Flash voice agent",
    "EspoCRM telephony integration",
    "Google Calendar free busy cache",
    "WebRTC SIP voice pipeline",
    "conversational turn reduction",
    "n8n staticData cache",
    "telephony dispatch bot",
  ],
  "deterministic-multi-agent-systems-production": [
    "AI content pipeline safety",
    "claims verification gate",
    "Qwen DashScope",
    "n8n workflow automation",
    "AI content engine",
    "fabricated claim detection",
    "Minions.AI architecture",
  ],
  "defensive-webhook-engineering-payment-gateways": [
    "bKash payment gateway",
    "Nagad webhook",
    "SSLCommerz IPN",
    "payment idempotency",
    "SSLCommerz validation API",
    "webhook fraud risk score",
    "payment audit log",
    "MathPro Academy",
  ],
  "offline-first-pwa-emergency-volunteer-networks": [
    "Telegram bot donor intake",
    "Gemini AI text parsing",
    "Badhan blood network",
    "University of Dhaka Amar Ekushey Hall",
    "donor eligibility search",
    "Telegram bot webhook",
    "LLM fallback chain",
    "regex parser fallback",
  ],
  "rendering-katex-formulas-nextjs-server-components": [
    "client-side KaTeX rendering",
    "runtime LaTeX detection",
    "Lexical editor migration",
    "DOMPurify sanitization",
    "MathPro Academy",
    "legacy content rendering",
  ],
  "conversational-commerce-webhook-architecture": [
    "SellerVai",
    "conversational commerce bot",
    "FastAPI async debouncer",
    "single-worker architecture",
    "FastAPI BackgroundTasks",
    "message debouncer",
    "Banglish NLP",
    "Meta Graph API Messenger WhatsApp",
  ],
  "high-speed-edge-verification-institutional-credentials": [
    "CPRBD, University of Dhaka",
    "academic credential verification",
    "University of Dhaka certificate",
    "structured certificate ID",
    "visual coordinate certificate designer",
    "SSLCommerz multi-installment",
    "blockchain alternative",
  ],
  "building-manifest-v3-ai-chrome-extensions": [
    "Chrome Extension Manifest V3",
    "self-healing DOM injection",
    "AI selector generation",
    "LinkedIn DOM obfuscation",
    "corrupted DOM detection",
    "LinkedIn AI assistant",
    "content script fallback chain",
  ],
  "engineering-precision-data-platforms-sft-rlhf": [
    "GenMorphics AI",
    "workforce management AI data",
    "RLHF SFT annotation",
    "Azure AD Entra ID SSO",
    "electronic NDA compliance",
    "PostgreSQL Row Level Security",
    "Cloudflare R2 presigned URL",
    "consensus QA",
  ],
  "scaling-competitive-programming-lms-architectures": [
    "Codervai CP",
    "competitive programming LMS",
    "PostgreSQL atomic upsert",
    "streak tracking race condition",
    "admin-triggered content publishing",
    "BunnyCDN Stream HLS",
  ],
  "nextjs-16-turbopack-deep-dive": [
    "Next.js 16 Turbopack",
    "React Server Components migration",
    "React 19 actions",
    "unstable_cache tag revalidation",
    "streaming SSR",
    "web performance",
  ],
  "craft-of-high-velocity-software-delivery": [
    "modern web stack",
    "PostgreSQL Prisma TypeScript",
    "Next.js App Router",
    "boring technology",
    "developer velocity",
    "high throughput architecture",
  ],
};

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found | Parvej Shah" };
  }

  const keywords = postKeywordsMap[slug] || [
    "software engineering",
    "AI systems developer",
    "Next.js",
    "TypeScript",
    "Parvej Shah",
    "University of Dhaka",
  ];

  // Determine dedicated OG social preview image:
  // WhatsApp and messaging platforms require images < 300KB (ideal: 70-150KB) and 1200x630 JPEG.
  let ogImageUrl = `${defaultSiteUrl}/blog/${post.slug}.jpg`;
  if (post.coverImage?.url) {
    if (post.coverImage.url.startsWith("http")) {
      // If R2 CDN image is a heavy PNG, point to its optimized 1200x630 JPEG companion
      ogImageUrl = post.coverImage.url.endsWith(".png")
        ? post.coverImage.url.replace(/\.png$/, ".jpg")
        : post.coverImage.url;
    } else if (post.coverImage.url.startsWith("/blog/")) {
      const jpgPath = post.coverImage.url.replace(/\.png$/, ".jpg");
      ogImageUrl = `${defaultSiteUrl}${jpgPath}`;
    }
  }

  const metaTitle = postMetaTitleMap[slug] || post.title;
  const canonicalUrl = `${defaultSiteUrl}/blog/${post.slug}`;

  return {
    title: `${metaTitle} | Parvej Shah`,
    description: post.excerpt,
    keywords,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: metaTitle,
      description: post.excerpt,
      url: canonicalUrl,
      siteName: "Parvej Shah",
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
          type: "image/jpeg",
        },
      ],
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      section: "Software Engineering",
      tags: keywords,
      authors: ["https://parvejshah.com"],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: post.excerpt,
      images: [ogImageUrl],
      creator: "@parvejshah",
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const stats = getReadingStats(post.content);
  const seo = await getSection("seo");
  const siteUrl = seo?.siteUrl || defaultSiteUrl;

  const keywords = postKeywordsMap[slug] || [
    "software engineering",
    "AI systems",
    "Next.js",
    "TypeScript",
  ];

  const absoluteImageUrl = post.coverImage
    ? post.coverImage.url.startsWith("http")
      ? post.coverImage.url
      : `${siteUrl}${post.coverImage.url}`
    : `${siteUrl}/og.jpg`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    keywords: keywords.join(", "),
    articleSection: "Software Engineering",
    inLanguage: "en-US",
    wordCount: stats.words,
    image: [absoluteImageUrl],
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: {
      "@type": "Person",
      name: "Parvej Shah",
      jobTitle: "Founder, Minions.AI",
      url: siteUrl,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Dhaka",
      },
      worksFor: {
        "@type": "Organization",
        name: "Minions.AI",
      },
      sameAs: [
        "https://github.com/parvej-shah",
        "https://www.linkedin.com/in/parvej-shah",
        "https://dev.to/parvejshah",
        "https://hashnode.com/@parvejshah",
        "https://medium.com/@parvejshah",
        "https://peerlist.io/parvejshah",
        "https://producthunt.com/@parvejshah",
      ],
    },
    publisher: {
      "@type": "Person",
      name: "Parvej Shah",
      url: siteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteUrl}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="site-white">
        <div className="mx-auto max-w-[760px] px-5 pb-12 pt-16 sm:pt-24">
          <Reveal>
            <Link href="/blog" className="site-eyebrow inline-block py-2 hover:text-[#12242a]">
              Writing
            </Link>
            <h1 className="site-display mt-4 text-[38px] sm:text-[56px]">{post.title}</h1>
            <MarkdownExcerpt className="site-sub mt-5 text-[19px] leading-relaxed sm:text-[21px]">
              {post.excerpt}
            </MarkdownExcerpt>
            <p className="mt-6 text-[15px] text-[#56656a]">
              Parvej Shah · {formatDate(post.publishedAt)}
              {post.updatedAt && post.updatedAt.getTime() > (post.publishedAt?.getTime() || 0) + 86400000
                ? ` · Updated ${formatDate(post.updatedAt)}`
                : ""}
              {` · ${stats.text}`}
            </p>
          </Reveal>
        </div>
      </section>

      {post.coverImage ? (
        <section className="site-white pb-12">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <Reveal className="relative aspect-[16/9] overflow-hidden rounded-[14px] bg-[#f3efe8]">
              <Image
                src={post.coverImage.url}
                alt={post.coverImage.alt || post.title}
                fill
                quality={100}
                unoptimized
                sizes="100vw"
                className="object-contain"
                priority
              />
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="site-white pb-24 pt-4">
        <div className="mx-auto max-w-[720px] px-5">
          <div className="prose-portfolio prose-portfolio-lg">
            <ReactMarkdown 
              remarkPlugins={markdownRemarkPlugins}
              components={{
                code(props: any) {
                  const { children, className, node, ...rest } = props;
                  const match = /language-(\w+)/.exec(className || "");
                  if (match && match[1] === "mermaid") {
                    return <Mermaid chart={String(children).replace(/\n$/, "")} />;
                  }
                  return <code {...rest} className={className}>{children}</code>;
                }
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          <Reveal className="mt-16 border-t border-[#ddd6cb] pt-10">
            <p className="site-display text-[30px]">Thanks for reading.</p>
            <p className="mt-1 text-[17px] text-[#56656a]">If your team spends its day on repetitive calls, I'd like to hear about it.</p>
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-[17px]">
              <Link href="/#talk" className="site-link">Book a call</Link>
              <Link href="/blog" className="site-link">More writing</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
