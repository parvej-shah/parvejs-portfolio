// Copy for the redesigned public site.
//
// Everything here mirrors what is already published on Parvej's LinkedIn
// (headline, About, Founder description) so the site and the profile say the
// same thing. Numbers carry a footnote id; never add a figure here without a
// source the owner has cleared for public use.

export const person = {
  name: "Parvej Shah",
  role: "Founder, Minions.AI",
  email: "hello@getminions.ai",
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
  whatWeSell: "AI voice agents that answer and make calls in Bangla.",
  tagline: "AI voice agents that answer and make calls in Bangla. Orders, delivery confirmations and payment reminders, day and night.",
  url: "https://www.getminions.ai",
  priyaUrl: "https://www.getminions.ai/bangla",
};

export const proof = {
  lead: "One cattle-feed distributor in Bangladesh, 29 October to 26 December 2026.",
  leadNote: 1,
  tiles: [
    { value: "2,894", label: "connected calls" },
    { value: "2,292", label: "conversations" },
    { value: "1,132", label: "dealers qualified" },
    { value: "2.29s → 0.80s", label: "median reply time" },
  ],
  caseStudy: "/case-studies/feed-dealer-lead-qualification",
};

// Figures come from the Minions.AI case studies file (27 Dec 2026), which
// replaces the earlier LinkedIn figures.
export const footnotes = [
  { id: 1, text: "Dealers qualified as trading in cattle feed, from 2,292 conversations held for a cattle-feed distributor in Bangladesh, 29 October to 26 December 2026. Source: saved call records." },
];

// Direct-answer block shown on the homepage under a question heading, so
// search and answer engines can quote it. Figures follow the proof tiles.
export const answerBlock = {
  question: "What does Minions.AI do, and has it worked in production?",
  answer:
    "Minions.AI builds AI voice agents that make and answer business phone calls, qualifying leads, following up sales calls and recovering missed calls. In production for a cattle-feed distributor in Bangladesh, its lead-qualification agent held 2,292 conversations and qualified 1,132 dealers between 29 October and 26 December 2026.",
};

// Short, homepage-only lines for the selected work panels, keyed by project slug.
// The full case study on /projects/[slug] still comes from the CMS.
export const workPanels = [
  {
    slug: "minions-ai",
    name: "Minions.AI Voice",
    line: "Bangla voice agents for lead qualification, sales follow-up and booking. See the case studies.",
    outcome: null,
    image: null,
  },
  {
    slug: "mathpro-academy",
    kind: "Coaching platform",
    name: "MathPro Academy",
    line: "A coaching platform for JSC, SSC and HSC students across Bangladesh.",
    outcome: "4,000+ students enrolled, with payments verified on the server.",
    image: "/projects/mathpro-review-thumb.jpg",
  },
  {
    slug: "sellervai",
    kind: "AI sales assistant for online shops",
    name: "SellerVai",
    line: "An AI salesperson for online shops on Messenger, WhatsApp, Instagram and Telegram.",
    outcome: "Rapid-fire messages merged into one reply, so customers never get duplicate answers.",
    image: "/projects/sellervai-home.png",
  },
  {
    slug: "genmorphics-ai",
    kind: "Workforce system for an annotation team",
    name: "GenMorphics AI",
    line: "One system for onboarding, task routing, NDAs and payroll.",
    outcome: "Replaced spreadsheet-run contractor operations with a single system of record.",
    image: "/projects/genmorphics-app.png",
  },
  {
    slug: "cprbd-du",
    kind: "Verifiable certificates",
    name: "CPRBD, University of Dhaka",
    line: "Certificates anyone can verify, and tuition paid in installments.",
    outcome: "Bulk certificate issuance, each one publicly verifiable by its ID.",
    image: "/projects/cprbd-home.png",
  },
];

// 100-word third-person bio, written once for /about, llms-full.txt and
// external profiles so answer engines quote the same object everywhere.
// Figures follow the proof tiles.
export const bio100 = "Parvej Shah is Founder at Minions.AI | Building AI voice agents to give businesses more time, better opportunities and the freedom to grow. Based in Dhaka, Bangladesh, he leads Minions.AI product and delivery. In production for a cattle-feed distributor in Bangladesh, a Minions.AI lead-qualification agent held 2,292 conversations and qualified 1,132 dealers between 29 October and 26 December 2026. He builds agents that answer, qualify, follow up and book, giving teams more time for human conversations. He studied at the Institute of Information Technology, University of Dhaka. His goal is to give 10 million people more time back by 2036.";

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
  statement: "Giving people more time, better opportunities and the freedom to achieve more.",
  why: "Too much of people's day goes to shallow, repeated tasks that take away their happiness, quality time and freedom.",
  ambition: "Our ambition is to give 10 million people more time, better opportunities and the freedom to achieve more over the next decade.",
};

// ROCKIN: the founders' values, from their Built to Last workbook (Dec 5,
// 2026), in their own meaning. Parvej confirmed the name and order on Dec 27.
// "initial" is the part of the name that spells ROCKIN. Parvej asked for no
// "in practice" lines (Dec 27): they read like internal rules.
export const values = [
  {
    name: "Respect",
    initial: "R",
    text: "Everyone we work with feels heard, valued and treated fairly.",
  },
  {
    name: "Ownership",
    initial: "O",
    text: "We answer for the outcome, not only the task.",
  },
  {
    name: "Client centricity",
    initial: "C",
    text: "We build for the real need and long-term value.",
  },
  {
    name: "Kaizen",
    initial: "K",
    text: "We improve something small every day.",
  },
  {
    name: "Integrity",
    initial: "In",
    text: "We stay honest, even when nobody is watching.",
  },
];

export const goal = "Our goal: give 10 million people more time by 2036.";

export const talk = {
  heading: "Let's talk.",
  sub: "Tell me about the calls your team makes every day.",
};

export const nav = [
  { label: "Case studies", href: "/case-studies" },
  { label: "Work", href: "/projects" },
  { label: "Writing", href: "/blog" },
  { label: "About", href: "/about" },
];

// Questions and answers shown on /about, and marked up as FAQPage there.
// Every answer must match what the site shows; figures follow the case studies.
export const faq = [
  {
    q: "Who is Parvej Shah?",
    a: "Parvej Shah is Founder at Minions.AI | Building AI voice agents to give businesses more time, better opportunities and the freedom to grow. Based in Dhaka, Bangladesh, he leads Minions.AI product and delivery and studied at the Institute of Information Technology, University of Dhaka.",
  },
  {
    q: "What is Minions.AI?",
    a: "Minions.AI builds AI voice agents that make and answer business phone calls: qualifying dealer leads, following up sales calls, confirming orders and deliveries, reminding customers about payments, and recovering missed calls, so human teams spend time on real conversations.",
  },
  {
    q: "Are Minions.AI's voice agents used in production?",
    a: "Yes. A lead-qualification agent for a cattle-feed distributor in Bangladesh held 2,292 conversations and qualified 1,132 dealers between 29 October and 26 December 2026. Other agents are a pilot, our own website agent, demos and one agent in testing.",
  },
  {
    q: "Do the agents say they are AI?",
    a: "Yes. When someone asks, our sales agent says it is an AI assistant and that a team member can call them.",
  },
  {
    q: "What results has Minions.AI delivered?",
    a: "In production for a cattle-feed distributor in Bangladesh, a Minions.AI lead-qualification agent held 2,292 conversations and qualified 1,132 dealers between 29 October and 26 December 2026.",
  },
  {
    q: "How does a Minions.AI pilot work?",
    a: "Book a 15-minute call from parvejshah.com and describe the calls your team makes every day. Minions.AI maps one call flow first, such as dealer lead qualification or missed-call recovery, agrees what success looks like, then pilots that single flow before expanding.",
  },
  {
    q: "Which languages do the agents speak?",
    a: "The client and website agents speak everyday Bangla. The receptionist demo speaks English.",
  },
  {
    q: "How can I talk to Parvej Shah?",
    a: "Book a 15-minute call or send a message from the contact form on parvejshah.com, or email hello@getminions.ai.",
  },
];
