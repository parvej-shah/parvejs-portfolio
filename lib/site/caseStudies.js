// Minions.AI case studies, from Parvej's "Minions AI case studies" file
// (27 Dec 2026, part B: website versions). Rules from that file:
// - Cases 1 and 2 are the same client. Never present them as two clients.
// - Keep client identity out of copy, and never call the lead agent by
//   the client's agent name.
// - Keep each case's label (production, pilot, demo, in testing).
// - Only the figures the file marks safe to publish, with period and source.
// - Use accurate verbs: qualified, held conversations. Published figures only.

export const caseStudyDefinitions = [
  { term: "Attempt", text: "We dialled the number." },
  { term: "Connected call", text: "The person answered and the agent started." },
  { term: "Conversation", text: "The person spoke at least once." },
  { term: "Qualified", text: "The agent qualified the dealer as trading in cattle feed." },
];

export const caseStudies = [
  {
    slug: "feed-dealer-lead-qualification",
    number: 1,
    title: "1,132 feed dealers, qualified by AI",
    label: "Production",
    sector: "Cattle-feed distributor, Bangladesh",
    language: "Bangla",
    summary:
      "A Bangla voice agent works through long dealer lists, so the client's team can start with the people who trade.",
    problem:
      "Staff phoned long dealer lists one by one to find who trades cattle feed. Many calls ended at a wrong number, a busy line or someone outside the trade, and there was no clear record of who said what.",
    headline: { value: "1,132", text: "dealers qualified from 2,292 conversations" },
    period: "29 October to 26 December 2026",
    source: "Saved call records.",
    figures: [
      { value: "2,894", label: "connected calls" },
      { value: "2,292", label: "conversations" },
      { value: "1,132", label: "dealers qualified" },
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
    longform: {
      answerQuestion: "How did a voice agent qualify 1,132 feed dealers by phone?",
      answer: "A Minions.AI voice agent qualified cattle-feed dealers by phone for a distributor in Bangladesh. Between 29 October and 26 December 2026 it held 2,292 conversations from 2,894 connected calls and qualified 1,132 dealers trading in cattle feed. Source: saved call records.",
      sections: [
        { heading: "Why dealer qualification is a phone problem", paragraphs: ["Distribution runs on phone calls. Before a sales team can sell anything, someone has to work through a long list of dealers and find out who actually trades in the product, who has moved on, and who was never in the trade at all. For one cattle-feed distributor in Bangladesh, that first pass was done by staff phoning dealer lists one by one.", "Most of those calls do not become sales conversations. A number is wrong, a line is busy, or the person who answers does not trade in cattle feed. The work still takes the same staff time, and at the end of the day there is no clear record of who said what, so the next person starts again from the same list. That is the problem this agent was built for: not closing sales, but finding the dealers worth a human conversation."] },
        { heading: "What the agent does on each call", paragraphs: ["The agent calls dealers from the client's list and speaks natural, everyday Bangla. Its job on the call is narrow: establish whether the person trades in cattle feed, and record the answer. Every line it can say follows wording the client approved, so it never invents a price or makes a promise the client did not agree to.", "Numbers that do not answer are retried automatically instead of depending on someone remembering to call back. Each call leaves a record the client's team can inspect: recordings, transcripts and the result, collected in a dashboard. The calls run on a local Bangladeshi phone line connected directly to Minions.AI's own voice engine.", "Speed matters on a live call, because a long pause after a dealer speaks feels like a broken line. Over the production period the median reply time was brought from 2.29 seconds, measured from 29 to 31 October 2026, to 0.80 seconds, measured from 19 to 26 December 2026."] },
        { heading: "How to read the figures", paragraphs: ["Between 29 October and 26 December 2026 the agent reached 2,894 connected calls, meaning the person answered and the agent started. Of those, 2,292 became conversations, meaning the person spoke at least once. From those conversations the agent qualified 1,132 dealers trading in cattle feed.", "Two simple ratios help read that funnel. About 79 of every 100 connected calls became a conversation (2,292 of 2,894), and about 49 of every 100 conversations ended with the dealer qualified (1,132 of 2,292).", "That gives the client's team a shorter, evidenced starting list: dealers who answered, spoke, and qualified as trading in cattle feed, each with a recording and transcript behind the result."] },
        { heading: "What happens after a dealer is qualified", paragraphs: ["A qualified dealer still needs a follow-up conversation about today's rate, where the goods come from, a sample, and how many trucks. That follow-up is covered by a second agent for the same client, described in case 2 as a pilot: 591 sales conversations between 23 November and 22 December 2026, and 632 of the 684 dealers it reached had first been qualified by this lead agent.", "Cases 1 and 2 are the same client. The figures carry their period and source: saved call records, 29 October to 26 December 2026."] },
        { heading: "Guardrails and limits", paragraphs: ["The agent works inside approved wording. It does not set its own prices, and it does not promise anything outside the lines the client agreed. When a person is needed, the work goes back to the client's team rather than the agent improvising.", "Recordings and transcripts sit behind every result for the client's team to review. The figures describe one distributor, one product and one period: production evidence for this workflow."] },
        { heading: "How a pilot like this starts", paragraphs: ["A pilot starts with one call flow, not a whole call centre. Book a 15-minute call and describe the calls your team makes every day. Minions.AI maps that one flow first, such as dealer lead qualification or missed-call recovery, agrees the approved wording and what a good outcome looks like, then pilots the single flow on real calls so recordings, transcripts and results can be reviewed before expanding."] },
      ],
      faq: [
        { q: "What does qualified mean in this case study?", a: "The agent qualified the dealer as trading in cattle feed during the call, with a recording and transcript behind each result for the client's team to review." },
        { q: "How many calls did the agent make?", a: "Between 29 October and 26 December 2026 there were 2,894 connected calls and 2,292 conversations, from which 1,132 dealers qualified. Source: saved call records." },
        { q: "Does the agent invent prices or promises?", a: "No. Every line follows wording the client approved, so the agent never invents a price or makes a promise the client did not agree to." },
      ],
    },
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
    ],
  },
];

export function getCaseStudy(slug) {
  return caseStudies.find((c) => c.slug === slug) ?? null;
}
