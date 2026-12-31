import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProjectGallery from "@/components/ProjectGallery";
import { getProjectBySlug, getPublishedProjects, getSection } from "@/lib/data/public";
import { getReadingStats, markdownRemarkPlugins } from "@/lib/markdown";
import Mermaid from "@/components/Mermaid";
import { workPanels } from "@/lib/site/content";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const defaultSiteUrl = "https://parvejshah.com";

const projectMetaTitleMap: Record<string, string> = {
  "genmorphics-ai": "GenMorphics AI Case Study: Workforce Management Platform | Parvej Shah",
  "cprbd-du": "CPRBD, University of Dhaka — Case Study: Certification & Tuition Platform | Parvej Shah",
  "mathpro-academy": "MathPro Academy Case Study: EdTech Platform with KaTeX | Parvej Shah",
  "sellervai": "SellerVai Case Study: Conversational Commerce Platform | Parvej Shah",
  "codervai-cp": "Codervai CP Case Study: Competitive Programming Platform | Parvej Shah",
  "minions-ai": "Minions.AI Voice Case Study: AI Voice Booking Agent | Parvej Shah",
  "minions-content-engine": "Minions.AI Content Engine Case Study: AI Marketing Pipeline | Parvej Shah",
};

// The DB summary is written for the on-page intro paragraph and runs 300-400
// chars — too long for a SERP snippet, which Google truncates around ~155-160.
// Shorter, meta-only descriptions for the case studies verified against source.
const projectMetaDescriptionMap: Record<string, string> = {
  "genmorphics-ai":
    "Enterprise workforce platform for GenMorphics AI: skill-based task routing, a custom NDA lifecycle engine, database-driven RBAC, and automated payroll.",
  "cprbd-du":
    "Credentialing platform for CPRBD at University of Dhaka: template-driven certificates, SSLCommerz multi-installment tuition, and a no-code staff CMS.",
  "mathpro-academy":
    "EdTech platform for 4,000+ Bangladeshi students: client-side KaTeX rendering, SSLCommerz/MFS checkout with bundles, and a no-code admin backend.",
  "sellervai":
    "Conversational commerce agent for Bangladeshi merchants: message debouncing, hybrid product search, intent scoring, and a merchant analytics dashboard.",
  "codervai-cp":
    "Competitive programming platform for 4,000+ students: atomic PostgreSQL streak upserts, admin-triggered chapter publishing, and CDN video walkthroughs.",
  "minions-ai":
    "AI voice booking agent: real EspoCRM and Calendar booking, a 5-minute availability cache, and a multi-slot intake that shortened average calls.",
  "minions-content-engine":
    "Automated content pipeline: a 4-stage Qwen workflow gated by a claims-checker that blocks unsourced and fabricated customer-result claims before publish.",
};

const caseStudySections = [
  { key: "problem", label: "The problem" },
  { key: "approach", label: "The approach" },
  { key: "solution", label: "What we built" },
  { key: "results", label: "What changed" },
] as const;

const projectKeywordsMap: Record<string, string[]> = {
  "minions-ai": [
    "Voice AI telephony",
    "Retell AI",
    "n8n automation",
    "Gemini Flash voice agent",
    "EspoCRM",
    "Google Calendar integration",
    "WebRTC SIP pipeline",
    "trade contractor dispatch bot",
    "AI voice latency",
  ],
  "minions-content-engine": [
    "AI content pipeline",
    "Qwen DashScope",
    "n8n workflow automation",
    "claims verification gate",
    "multi-tenant SaaS onboarding",
    "Supabase Postgres Prisma",
    "automated marketing content",
  ],
  "genmorphics-ai": [
    "AI data annotation platform",
    "RLHF SFT workforce management",
    "Azure AD Entra ID SSO",
    "PostgreSQL Row Level Security",
    "NextAuth.js",
    "Cloudflare R2",
    "enterprise AI dashboard",
  ],
  "mathpro-academy": [
    "EdTech coaching platform",
    "client-side KaTeX rendering",
    "Lexical rich-text editor",
    "SSLCommerz payment gateway",
    "bKash Nagad tuition",
    "course access control",
    "quiz import LLM",
  ],
  "badhan-blood-network": [
    "Badhan blood donation network",
    "Amar Ekushey Hall University of Dhaka",
    "Telegram bot donor intake",
    "Gemini AI parsing",
    "donor eligibility search",
    "Workbox PWA caching",
  ],
  "sellervai": [
    "SellerVai",
    "conversational commerce bot",
    "FastAPI DeepSeek agent",
    "PGVector FastEmbed hybrid search",
    "Gemini Vision marketing content",
    "Meta Graph API WhatsApp Messenger",
    "message debouncing",
    "intent qualification scoring",
  ],
  "cprbd-du": [
    "CPRBD, University of Dhaka",
    "University of Dhaka certificate verification",
    "structured certificate ID",
    "SSLCommerz multi-installment",
    "visual certificate designer",
    "block-based CMS",
  ],
  "codervai-cp": [
    "Codervai CP",
    "competitive programming platform",
    "atomic SQL upsert streak tracking",
    "PostgreSQL race condition",
    "admin-triggered content publishing",
    "BunnyCDN Stream HLS video",
  ],
};

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found | Parvej Shah" };
  }

  const keywords = projectKeywordsMap[slug] || [
    "software engineering",
    "full-stack project",
    "Next.js",
    "TypeScript",
    "Parvej Shah",
    "University of Dhaka",
  ];

  const absoluteImageUrl = project.gallery[0]
    ? project.gallery[0].url.startsWith("http")
      ? project.gallery[0].url
      : `${defaultSiteUrl}${project.gallery[0].url}`
    : `${defaultSiteUrl}/og.jpg`;

  const pageTitle = projectMetaTitleMap[slug] || `${project.title} — Case Study | Parvej Shah`;
  const pageDescription = projectMetaDescriptionMap[slug] || project.summary;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: pageTitle,
      description: pageDescription,
      url: `/projects/${project.slug}`,
      images: [
        {
          url: absoluteImageUrl,
          alt: project.gallery[0]?.alt || project.title,
        },
      ],
      modifiedTime: project.updatedAt.toISOString(),
      section: "Software Engineering Case Studies",
      tags: keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [absoluteImageUrl],
      creator: "@parvejshah",
    },
  };
}

// The Minions.AI CMS entry still describes the demo receptionist as a live
// client and uses figures the case studies file could not support, so its
// URL now leads to the case studies. The slug itself stays in the CMS.
const MOVED_TO_CASE_STUDIES = new Set(["minions-ai"]);

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  if (MOVED_TO_CASE_STUDIES.has(slug)) permanentRedirect("/case-studies/feed-dealer-lead-qualification");
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const panel = workPanels.find((item) => item.slug === project.slug);
  const intro = panel?.line || project.summary;

  const seo = await getSection("seo");
  const siteUrl = seo?.siteUrl || defaultSiteUrl;

  const keywords = projectKeywordsMap[slug] || [
    "software engineering",
    "full-stack development",
    "Next.js",
    "TypeScript",
  ];

  const absoluteImageUrl = project.gallery[0]
    ? project.gallery[0].url.startsWith("http")
      ? project.gallery[0].url
      : `${siteUrl}${project.gallery[0].url}`
    : `${siteUrl}/og.jpg`;

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.summary,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    keywords: keywords.join(", "),
    image: absoluteImageUrl,
    dateCreated: project.createdAt.toISOString(),
    dateModified: project.updatedAt.toISOString(),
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
    url: `${siteUrl}/projects/${project.slug}`,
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
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteUrl}/projects/${project.slug}`,
      },
    ],
  };

  const meta = [
    { label: "Client", value: project.client || "Independent product" },
    { label: "Role", value: project.role || "Full-stack development" },
    { label: "Timeline", value: project.timeline || "Ongoing" },
  ];

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="site-white">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 pb-16 pt-16 sm:pb-20 sm:pt-24">
          <Reveal>
            <Link href="/projects" className="site-eyebrow inline-block py-2 hover:text-[#12242a]">
              Work
            </Link>
            <h1 className="site-display mt-4 max-w-[860px] text-[44px] sm:text-[64px]">{project.title}</h1>
            <p className="site-sub mt-5 max-w-[680px] text-[19px] sm:text-[24px]">{intro}</p>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[17px]">
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="site-link">
                  Visit the live site
                </a>
              ) : null}
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="site-link">
                  {project.githubUrl.includes("github.com") ? "View the source" : "View the listing"}
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      {project.outcome ? (
        <section className="site-gray">
          <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 sm:py-24">
            <Reveal>
              <p className="site-eyebrow">Outcome</p>
              <p className="site-display mt-4 max-w-[900px] text-[34px] sm:text-[52px]">{project.outcome}</p>
              {project.outcomeContext ? (
                <p className="mt-5 max-w-[620px] text-[17px] leading-relaxed text-[#56656a]">
                  {project.outcomeContext}
                </p>
              ) : null}
            </Reveal>
          </div>
        </section>
      ) : null}

      {project.gallery.length > 0 ? (
        <section className="site-white py-16 sm:py-20">
          <ProjectGallery assets={project.gallery} projectTitle={project.title} />
        </section>
      ) : null}

      <section className="site-gray">
        <div className="mx-auto max-w-[720px] px-5 py-20 sm:py-28">
          <Reveal>
            <dl className="grid gap-6 border-b border-[#ddd6cb] pb-10 sm:grid-cols-3">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="text-[13px] text-[#56656a]">{item.label}</dt>
                  <dd className="mt-1 text-[17px] font-medium leading-snug text-[#12242a]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {caseStudySections.map((section) => {
            const value = project[section.key];
            if (!value) return null;
            return (
              <Reveal key={section.key} className="mt-14">
                <h2 className="site-display text-[32px] sm:text-[32px]">{section.label}</h2>
                <div className="prose-portfolio mt-5">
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
                      },
                    }}
                  >
                    {value}
                  </ReactMarkdown>
                </div>
              </Reveal>
            );
          })}

          {project.keyFeatures.length > 0 ? (
            <Reveal className="mt-14">
              <h2 className="site-display text-[32px] sm:text-[32px]">Key features</h2>
              <ul className="mt-5 space-y-4">
                {project.keyFeatures.map((item) => (
                  <li key={item} className="border-l-2 border-[var(--site-accent)] pl-4 text-[17px] leading-relaxed text-[#2f3d41]">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}

          {project.techStack.length > 0 ? (
            <Reveal className="mt-14">
              <h2 className="site-display text-[32px] sm:text-[32px]">Built with</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((item) => (
                  <li key={item} className="rounded-full bg-[#ffffff] px-3.5 py-1.5 text-[14px] text-[#12242a]">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </section>

      <section className="site-white">
        <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8">
          <Reveal>
            <h2 className="site-display text-[36px] sm:text-[48px]">Want something like this?</h2>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[17px]">
              <Link href="/#talk" className="site-btn">Book a call</Link>
              <Link href="/projects" className="site-link">See all work</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
