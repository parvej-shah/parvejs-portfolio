"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";

const VIDEO_ID = "MTt38ImF6ZU";

// A short, word-for-word excerpt from Abdul Aziz's recommendation, for the
// homepage. The full quote and the other recommendations are on /about.
const SHORT_QUOTE = "He always over-delivers beyond what he commits to.";

export default function Voices({ items = [], compact = false, tone = "gray" }) {
  const [playing, setPlaying] = useState(false);
  const [lead, ...rest] = items;
  if (!lead) return null;

  return (
    <section className={tone === "gray" ? "site-gray" : "site-white"} id="voices">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <Reveal>
          {compact ? null : <p className="site-eyebrow">What people say</p>}
          <blockquote
            className={`site-display ${compact ? "text-[36px] !leading-[1.15] sm:text-[52px]" : "mt-6 text-[26px] !leading-[1.25] sm:text-[31px]"}`}
          >
            <span className="text-[var(--site-accent)]">“</span>
            {compact ? SHORT_QUOTE : lead.quote}
            <span className="text-[var(--site-accent)]">”</span>
          </blockquote>
          <p className="mt-7 text-[16px] font-medium text-[#12242a]">{lead.name}</p>
          <p className="text-[15px] text-[#56656a]">{lead.role}</p>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative aspect-video overflow-hidden rounded-[14px] bg-black">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=en`}
                title={`Video review from ${lead.name}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 size-full"
                aria-label={`Play the video review from ${lead.name}`}
              >
                <Image
                  src="/projects/mathpro-review-thumb.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 960px) 100vw, 880px"
                  className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                />
                                <span className="absolute bottom-5 right-5 flex items-center gap-3 rounded-[10px] bg-[#12242a]/85 py-2 pl-2 pr-4 text-left text-[#ffffff] backdrop-blur-sm">
                  <span className="flex size-10 items-center justify-center rounded-[8px] bg-[#fbfaf7] text-[#12242a] transition-transform duration-300 group-hover:scale-105">
                    <svg viewBox="0 0 24 24" className="ml-0.5 size-5 fill-current" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[17px] font-semibold">Watch the review</span>
                    <span className="block text-[13px] text-[#ffffff]/80">2:07 · English subtitles</span>
                  </span>
                </span>
              </button>
            )}
          </div>
        </Reveal>
        </div>

        {!compact && rest.length ? (
          <div className="mt-16 grid gap-4 md:grid-cols-2">
            {rest.map((item, i) => (
              <Reveal key={item.name} delay={i * 60} className="site-tile flex flex-col justify-between p-8">
                <p className="text-[17px] leading-[1.55] text-[#12242a]">“{item.quote}”</p>
                <div className="mt-6 flex items-center gap-3">
                  {item.avatarUrl ? (
                    <Image src={item.avatarUrl} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
                  ) : (
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#f3efe8] text-[13px] font-semibold text-[#56656a]">
                      {item.initials}
                    </span>
                  )}
                  <div className="leading-tight">
                    <p className="text-[15px] font-semibold text-[#12242a]">{item.name}</p>
                    <p className="text-[13px] text-[#56656a]">{item.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
