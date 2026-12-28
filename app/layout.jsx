import "./globals.css";
import "./site.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SiteNav from "../components/site/SiteNav";
import SiteFooter from "../components/site/SiteFooter";
import RevealProvider from "../components/RevealProvider";
import { Inter, Instrument_Serif } from "next/font/google";
import { cn } from "@/lib/utils";
import { getSection } from "@/lib/data/public";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

// Only the production deployment may be indexed. Vercel previews and local
// builds send noindex, and robots.txt blocks them too (app/robots.js).
const isProduction = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

const defaultSeo = {
  title: "Parvej Shah, Founder at Minions.AI | AI voice agents",
  description:
    "Founder at Minions.AI | Building AI voice agents to give businesses more time, better opportunities and the freedom to grow. In production, a Minions.AI agent AI-qualified 1,132 dealers for one distributor, Oct-Dec 2026 (client unnamed). Case studies, work and writing from Dhaka, Bangladesh.",
  ogImage: "/og.jpg",
  siteUrl: "https://parvejshah.com",
};

export async function generateMetadata() {
  const seoSection = await getSection("seo");
  // Title and description follow the LinkedIn positioning in code until the
  // CMS "seo" section is updated; siteUrl and ogImage still come from the CMS.
  const seo = { ...defaultSeo, ...seoSection, title: defaultSeo.title, description: defaultSeo.description };

  return {
    metadataBase: new URL(seo.siteUrl),
    title: { default: seo.title, template: "%s" },
    description: seo.description,
    keywords: ["Parvej Shah", "Minions.AI", "AI voice agent", "voice AI Bangladesh", "AI receptionist", "dealer lead qualification", "missed call recovery", "Retell AI developer", "Dubai real estate AI"],
    authors: [{ name: "Parvej Shah Labib" }],
    robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: seo.siteUrl,
      title: seo.title,
      description: seo.description,
      images: [{ url: seo.ogImage, width: 1200, height: 630, alt: seo.title }],
      locale: "en_US",
      siteName: "Parvej Shah",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [seo.ogImage],
    },
  };
}

export default async function RootLayout({ children }) {
  const seoSection = await getSection("seo");
  const seo = { ...defaultSeo, ...seoSection };

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Parvej Shah",
    alternateName: ["Parvej Shah Labib", "Parvej Shah Shah Labib"],
    url: seo.siteUrl,
    image: new URL("/og.jpg", seo.siteUrl).toString(),
    jobTitle: "Founder at Minions.AI",
    description: "Founder at Minions.AI | Building AI voice agents to give businesses more time, better opportunities and the freedom to grow.",
    worksFor: {
      "@type": "Organization",
      name: "Minions.AI",
      url: "https://www.getminions.ai",
    },
    workLocation: {
      "@type": "Place",
      name: "Dhaka, Bangladesh",
    },
    email: "hello@getminions.ai",
    knowsAbout: [
      "AI voice agents",
      "Retell AI",
      "Voice AI pipelines",
      "Dealer lead qualification",
      "Missed-call recovery",
      "Real estate speed-to-lead",
      "AI receptionist",
      "Conversational AI for sales",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Institute of Information Technology, University of Dhaka",
    },
    sameAs: [
      "https://www.linkedin.com/in/parvejshah/",
      "https://github.com/parvej-shah",
      "https://dev.to/parvejshah",
      "https://parvejshah.medium.com/",
      "https://www.producthunt.com/@parvejshah",
      "https://hashnode.com/@parvejshah",
      "https://peerlist.io/parvejshah",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Parvej Shah, Founder of Minions.AI",
    url: seo.siteUrl,
    description: seo.description,
    author: {
      "@type": "Person",
      name: "Parvej Shah",
    },
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Minions.AI",
    url: "https://www.getminions.ai",
    description: "Founder at Minions.AI | Building AI voice agents to give businesses more time, better opportunities and the freedom to grow.",
    email: "hello@getminions.ai",
    sameAs: ["https://www.linkedin.com/company/getminionsai/", "https://www.getminions.ai"],
    founder: { "@type": "Person", name: "Parvej Shah", url: seo.siteUrl },
    areaServed: ["Bangladesh", "United Arab Emirates"],
  };

  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn("font-sans", inter.variable, serif.variable)}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Parvej Shah, writing"
          href="/rss.xml"
        />
      </head>
      <body>
        <a href="#main" className="sr-only z-[100] rounded-[8px] bg-[#12242a] px-4 py-2 text-[#fbfaf7] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <RevealProvider />
        <SiteNav />
        {children}
        <SiteFooter />
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-D6W1SP6Y6H"
        />
        <Script id="gtag-init" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-D6W1SP6Y6H');
          `}
        </Script>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
