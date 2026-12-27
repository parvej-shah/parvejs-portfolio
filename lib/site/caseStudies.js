// Minions.AI case studies, from Parvej's "Minions AI case studies" file
// (27 Dec 2026, part B: website versions). Rules from that file:
// - Cases 1 and 2 are the same client. Never present them as two clients.
// - No client has given written permission to be named. Keep them anonymous,
//   and never call the lead agent by the client's agent name.
// - Keep each case's label (production, pilot, demo, in testing).
// - Only the figures the file marks safe to publish, with period and source.
// - "Qualified" is the AI's own label; say "AI-qualified".

export const caseStudyDefinitions = [
  { term: "Attempt", text: "We dialled the number." },
  { term: "Connected call", text: "The person answered and the agent started." },
  { term: "Conversation", text: "The person spoke at least once." },
  { term: "AI-qualified", text: "The agent labelled the dealer as trading in cattle feed. These labels are set by the AI and are not confirmed orders or sales." },
];

export const caseStudies = [
  {
    slug: "feed-dealer-lead-qualification",
    number: 1,
    title: "1,100+ feed dealers, qualified by AI",
    label: "Production",
    sector: "Cattle-feed distributor, Bangladesh",
    language: "Bangla",
    summary:
      "A Bangla voice agent works through long dealer lists, so the client's team can start with the people who trade.",
    problem:
      "Staff phoned long dealer lists one by one to find who trades cattle feed. Many calls ended at a wrong number, a busy line or someone outside the trade, and there was no clear record of who said what.",
    headline: { value: "1,132", text: "AI-qualified dealers from 2,292 conversations" },
    period: "29 October to 26 December 2026",
    source: "Saved call records. Qualification is set by the AI, and AI-qualified dealers are not confirmed orders or sales.",
    figures: [
      { value: "2,894", label: "connected calls" },
      { value: "2,292", label: "conversations" },
      { value: "1,132", label: "AI-qualified dealers" },
      { value: "2.29s → 0.80s", label: "median reply time, 29 to 31 Oct against 19 to 26 Dec" },
    ],
    built: [
      "An outbound agent that speaks natural, everyday Bangla",
      "Approved wording for every line, so it never invents a price or promise",
      "Automatic retries for unanswered numbers",
      "A dashboard with recordings, transcripts and results",
      "A local Bangladeshi phone line connected directly to our own voice engine",
      "Median reply time brought from 2.29 to 0.80 seconds",
    ],
    showDefinitions: true,
  },
  {
    slug: "feed-dealer-sales-follow-up",
    number: 2,
    title: "From qualified lead to sales call",
    label: "Pilot",
    sector: "Cattle-feed distributor, Bangladesh",
    language: "Bangla",
    sameClientAs: "feed-dealer-lead-qualification",
    summary:
      "A second agent follows up qualified dealers with today's rate, product answers and booking requests.",
    problem:
      "A qualified dealer still needs a follow-up call: today's rate, where the goods come from, a sample, how many trucks. The same small team also handled every other call and sale.",
    headline: { value: "591", text: "sales conversations held in Bangla" },
    period: "23 November to 22 December 2026, 10 calling days",
    source: "Call records.",
    figures: [
      { value: "706", label: "connected calls" },
      { value: "591", label: "conversations" },
      { value: "632 of 684", label: "dealers reached had first been qualified by the lead agent" },
    ],
    built: [
      "A sales agent that picks up where the lead agent stops: 632 of the 684 dealers it reached had already been qualified",
      "Negotiation only within rates the client approves",
      "A full read-back before any booking is recorded",
      "Dealer memory, so the next call continues the last one",
      "An open answer when asked: she says she is an AI assistant",
      "A callback request to the client's team when a person is needed",
    ],
    showDefinitions: true,
  },
  {
    slug: "priya-web-agent",
    number: 3,
    title: "Meet Priya, our own agent",
    label: "Live on our own website",
    sector: "Minions.AI",
    language: "Bangla",
    summary: "Visitors can talk to a Bangla voice agent instead of only reading about one.",
    problem:
      "A visitor who wants to know whether a voice agent suits their business had to read a page or fill in a form. We wanted them to hear one answer.",
    headline: { value: "3", text: "live calls at the same time in testing" },
    period: "25 December 2026",
    source: "Our own live check.",
    figures: [],
    built: [
      "A voice agent that runs in the browser, with nothing to install",
      "One conversation engine for website and phone",
      "A check on every sentence before it is spoken",
      "Contact details and a short summary for our team",
      "WhatsApp enquiries on the same team dashboard",
      "2,222 automated tests behind it",
    ],
    link: { href: "https://www.getminions.ai/bangla", label: "Talk to Priya on getminions.ai" },
  },
  {
    slug: "receptionist-booking-demo",
    number: 4,
    title: "A receptionist that books appointments",
    label: "Demo",
    sector: "Pest control and real estate",
    language: "English",
    summary: "A working demo that answers in English, checks a real calendar and books the visit.",
    problem:
      "Small service businesses miss calls while they are on a job or with a client. This demo shows how an agent could handle those calls. It is not a client result.",
    headline: { value: "1,272 → 92 ms", text: "repeat availability checks, cut by storing open slots" },
    period: "August 2026, demo system",
    source: "Project logs.",
    figures: [],
    built: [
      "An inbound receptionist for two industries: pest-control visits and property viewings",
      "Live Google Calendar checking, booking, changing and cancelling",
      "A CRM record for each booking",
      "Confirmation only after the calendar accepts the booking",
      "Company profiles that adapt the demo to a new business",
    ],
  },
  {
    slug: "toy-shop-invitations-demo",
    number: 5,
    title: "Personal invitations for a toy shop",
    label: "Demo",
    sector: "Educational toy retailer, Bangladesh",
    language: "Bangla",
    summary: "A friendly Bangla agent that invites loyal parents to a new experience centre.",
    problem: "The shop opened an experience centre and wanted to invite loyal customers personally, by phone.",
    headline: { value: "18", text: "toys the agent can answer questions about" },
    period: "7 December 2026, demo",
    source: "Product file.",
    figures: [],
    built: [
      "A warm, personal invitation call",
      "Prices and age advice taken from the shop's own list",
      "Shorter wording when a customer already knows the offer",
      "Shop details that change without reprogramming",
      "Built and test-called within two days on our existing voice engine",
    ],
  },
  {
    slug: "scout-travel-partners",
    number: 6,
    title: "Scout finds the right partners",
    label: "In testing",
    sector: "B2B travel company, Bangladesh",
    language: "Bangla",
    summary:
      "An outreach agent that learns whether an agency buys, supplies or does both, then arranges a call back.",
    problem:
      "The company wants to find travel agencies that could buy from it, supply it, or both, and pass the right ones to a person.",
    headline: { value: "~50s", text: "for a complete partner call, in simulation" },
    period: "22 December 2026, in simulation",
    source: "Test results.",
    figures: [],
    built: [
      "Separate paths for buyers, suppliers and agencies that do both",
      "Answers to the caller's questions before asking its own",
      "A one-sentence opening",
      "Permission asked before a team member calls",
      "297 automated tests before the first partner call",
    ],
  },
];

export function getCaseStudy(slug) {
  return caseStudies.find((c) => c.slug === slug) ?? null;
}
