// Copy for the redesigned public site.
//
// Everything here mirrors what is already published on Parvej's LinkedIn
// (headline, About, Founder description) so the site and the profile say the
// same thing. Numbers carry a footnote id; never add a figure here without a
// source the owner has cleared for public use.

export const person = {
  name: "Parvej Shah",
  role: "Founder, Minions.AI",
  email: "parvejshahlabib007@gmail.com",
  location: "Dhaka, Bangladesh",
  linkedinHeadline:
    "Founder at Minions.AI | Building AI voice agents to give businesses more time, better opportunities and the freedom to grow.",
};

export const hero = {
  headline: "AI should give businesses more time to be human.",
  sub: "I'm Parvej Shah, founder of Minions.AI. We're building AI voice agents to give businesses more time, better opportunities and the freedom to grow.",
};

export const problem = {
  line: "When you're having hundreds of calls a day, how much time is left to actually get to know your customers?",
};

export const minions = {
  name: "Minions.AI",
  // English take on Minions.AI's headline on getminions.ai/bangla. The site is English only.
  bigLine: "Every missed call is a missed order.",
  tagline: "AI voice agents that answer and make calls in Bangla. Orders, delivery confirmations and payment reminders, day and night.",
  url: "https://www.getminions.ai",
  priyaUrl: "https://www.getminions.ai/bangla",
};

export const proof = {
  lead: "One distributor in Bangladesh. Less than two months.",
  leadNote: 1,
  tiles: [
    { value: "3,348", label: "connected outbound calls", note: 2 },
    { value: "2,679", label: "conversations" },
    { value: "1,133", label: "potential dealer leads, found through AI qualification", note: 3 },
    { value: "2.24s → 0.80s", label: "median response time", note: 4 },
  ],
  extra: "Five voice agents, built on our own technology stack.",
};

export const footnotes = [
  { id: 1, text: "Figures from one production deployment for a distributor in Bangladesh, over less than two months in late 2026. The client is not named." },
  { id: 2, text: "Connected calls count answered outbound calls only. Unanswered attempts are not included." },
  { id: 3, text: "Potential dealer leads are contacts our AI agents qualified as interested buyers. They are not confirmed orders or sales." },
  { id: 4, text: "Median response time of our voice agents, before and after our optimisation work." },
];

// Short, homepage-only lines for the selected work panels, keyed by project slug.
// The full case study on /projects/[slug] still comes from the CMS.
export const workPanels = [
  {
    slug: "minions-ai",
    name: "Minions.AI Voice",
    line: "A booking agent that checks the calendar and writes to the CRM before it says \u201cconfirmed\u201d.",
    outcome: "Average booking call cut from about 3m40s to 2m18s, measured across 45 recent calls.",
    image: null,
  },
  {
    slug: "mathpro-academy",
    name: "MathPro Academy",
    line: "A coaching platform for JSC, SSC and HSC students across Bangladesh.",
    outcome: "4,000+ students enrolled, with payments verified on the server.",
    image: "/projects/mathpro-review-thumb.jpg",
  },
  {
    slug: "sellervai",
    name: "SellerVai",
    line: "An AI salesperson for online shops on Messenger, WhatsApp, Instagram and Telegram.",
    outcome: "Rapid-fire messages merged into one reply, so customers never get duplicate answers.",
    image: "/projects/sellervai-home.png",
  },
  {
    slug: "genmorphics-ai",
    name: "GenMorphics AI",
    line: "One system for onboarding, task routing, NDAs and payroll.",
    outcome: "Replaced spreadsheet-run contractor operations with a single system of record.",
    image: "/projects/genmorphics-app.png",
  },
  {
    slug: "cprbd-du",
    name: "CPRBD, University of Dhaka",
    line: "Certificates anyone can verify, and tuition paid in installments.",
    outcome: "Bulk certificate issuance, each one publicly verifiable by its ID.",
    image: "/projects/cprbd-home.png",
  },
];

export const aboutShort = [
  "I believe AI should give businesses more time to be human.",
  "A surprising amount of time goes into work that repeats itself every day. Following up with potential customers, confirming orders, answering the same questions and scheduling appointments.",
  "At Minions.AI, we're building voice agents that handle those repetitive conversations, so businesses have more time for the personal ones.",
];

// The published LinkedIn About, paragraph by paragraph.
export const aboutFull = [
  "I believe AI should give businesses more time to be human.",
  "I'm Parvej Shah, founder of Minions.AI. We're building AI voice agents for businesses.",
  "A surprising amount of time goes into work that repeats itself every day. Following up with potential customers, confirming orders, answering the same questions and scheduling appointments.",
  "When you're having hundreds of these conversations a day, how much time do you have left to actually get to know your customers?",
  "Sitting down with a client, understanding their challenges, remembering a conversation you had months ago. These are the little things that build lasting relationships.",
  "At Minions.AI, we're building voice agents that handle repetitive conversations so businesses have more time for those personal interactions and the freedom to pursue new opportunities.",
  "I spend much of my time understanding how businesses operate, experimenting with conversational AI and figuring out how to build reliable voice infrastructure at an affordable cost.",
  "I'm also interested in what makes companies last for generations. How do you build a team that makes good decisions without depending on its founders? How do you stay close to your customers as you grow?",
  "These are some of the questions I'm working through as we build Minions.AI.",
];

export const purpose = {
  statement: "To give people more time, better opportunities and the freedom to achieve more.",
  ambition: "Our ambition is to reach 10 million people over the next decade.",
};

export const values = [
  { name: "Ownership", text: "We follow our commitments through to the outcome." },
  { name: "Integrity", text: "We report mistakes and limitations openly." },
  { name: "Client centricity", text: "We start by understanding the actual problem." },
  { name: "Kaizen", text: "We learn, experiment and improve a little every day." },
  { name: "Respect", text: "We listen, give credit and treat people fairly." },
];

export const talk = {
  heading: "Let's talk.",
  sub: "Tell me about the calls your team makes every day.",
};

export const nav = [
  { label: "Work", href: "/projects" },
  { label: "Writing", href: "/blog" },
  { label: "About", href: "/about" },
];
