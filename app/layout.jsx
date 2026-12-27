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
  title: "Parvej Shah, founder of Minions.AI | Bangla AI voice agents",
  description:
    "Parvej Shah is the founder of Minions.AI, which builds AI voice agents that make and answer calls in Bangla. Case studies, work and writing from Dhaka, Bangladesh.",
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
    jobTitle: "Founder, Minions.AI",
    worksFor: {
      "@type": "Organization",
      name: "Minions.AI",
      url: "https://www.getminions.ai",
    },
    workLocation: {
      "@type": "Place",
      name: "Dhaka, Bangladesh",
    },
    email: "parvejshahlabib007@gmail.com",
    knowsAbout: [
      "AI voice agents",
      "Bangla voice AI",
      "Outbound lead qualification calls",
      "Conversational AI for sales",
      "Telephony and real-time speech",
      "Software engineering",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Institute of Information Technology, University of Dhaka",
    },
    sameAs: [
      "https://github.com/parvej-shah",
      "https://www.linkedin.com/in/parvej-shah",
      "https://dev.to/parvejshah",
      "https://hashnode.com/@parvej-shah",
      "https://parvejshah.hashnode.dev",
      "https://medium.com/@parvejshah",
      "https://peerlist.io/parvejshah",
      "https://www.producthunt.com/@parvejshah",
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
    description: "AI voice agents that answer and make calls in Bangla, for businesses in Bangladesh and abroad.",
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
