import { NextResponse } from "next/server";

export const dynamic = "force-static";
export const revalidate = 86400;

// Machine-readable brand facts for search and answer engines.
// Mirrors what parvejshah.com shows publicly; figures carry label and period.
export async function GET() {
  return NextResponse.json(
    {
      name: "Parvej Shah",
      alternateName: "Parvej Shah Labib",
      role: "Founder at Minions.AI",
      headline:
        "Founder at Minions.AI | Building AI voice agents to give businesses more time, better opportunities and the freedom to grow",
      company: "Minions.AI",
      location: "Dhaka, Bangladesh",
      websites: ["https://parvejshah.com", "https://www.getminions.ai"],
      email: "hello@getminions.ai",
      profiles: [
        "https://www.linkedin.com/in/parvejshah/",
        "https://github.com/parvej-shah",
        "https://dev.to/parvejshah",
        "https://parvejshah.medium.com/",
        "https://www.producthunt.com/@parvejshah",
        "https://hashnode.com/@parvejshah",
        "https://peerlist.io/parvejshah",
        "https://www.youtube.com/@parvejshahlabib",
      ],
      purpose:
        "Giving people more time, better opportunities and the freedom to achieve more.",
      goal: "Give 10 million people more time by 2036.",
      values: ["Respect", "Ownership", "Client centricity", "Kaizen", "Integrity"],
      knowsAbout: [
        "AI voice agents",
        "Retell AI",
        "Voice AI pipelines",
        "Dealer lead qualification",
        "Missed-call recovery",
        "Real estate speed-to-lead",
        "AI receptionist",
      ],
      keywords: [
        "Parvej Shah",
        "Minions.AI",
        "AI voice agent",
        "voice AI Bangladesh",
        "AI receptionist",
        "dealer lead qualification",
        "missed call recovery",
        "Retell AI developer",
        "Dubai real estate AI",
      ],
      proof: [
        {
          label: "production",
          metric: "1,132 dealers qualified",
          detail:
            "2,292 conversations held and 1,132 dealers qualified for a cattle-feed distributor in Bangladesh",
          period: "29 October to 26 December 2026",
          source: "https://parvejshah.com/case-studies/feed-dealer-lead-qualification",
        },
      ],
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    }
  );
}
