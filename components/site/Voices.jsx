"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";

const VIDEO_ID = "MTt38ImF6ZU";

export default function Voices({ items = [] }) {
  const [playing, setPlaying] = useState(false);
  const [lead, ...rest] = items;
  if (!lead) return null;

  return (
    <section className="site-white" id="voices">
      <div className="mx-auto max-w-[1024px] px-5 py-24 sm:py-32">
        <Reveal className="text-center">
          <p className="site-eyebrow">What people say</p>
          <blockquote className="site-display mx-auto mt-6 max-w-[820px] text-[22px] !leading-[1.3] sm:text-[30px]">
            “{lead.quote}”
          </blockquote>
          <p className="mt-6 text-[17px] text-[#1d1d1f]">{lead.name}</p>
          <p className="text-[15px] text-[#6e6e73]">{lead.role}</p>
        </Reveal>

        <Reveal delay={80} className="mx-auto mt-14 max-w-[880px]">
          <div className="relative aspect-video overflow-hidden rounded-[28px] bg-black">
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
                <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-6 left-6 flex items-center gap-3 text-left text-[#ffffff]">
                  <span className="flex size-12 items-center justify-center rounded-full bg-[#ffffff]/90 text-[#1d1d1f] transition-transform duration-300 group-hover:scale-105">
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

        {rest.length ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {rest.map((item, i) => (
              <Reveal key={item.name} delay={i * 60} className="site-tile flex flex-col justify-between p-8">
                <p className="text-[17px] leading-[1.55] text-[#1d1d1f]">“{item.quote}”</p>
                <div className="mt-6 flex items-center gap-3">
                  {item.avatarUrl ? (
                    <Image src={item.avatarUrl} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
                  ) : (
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#f5f5f7] text-[13px] font-semibold text-[#6e6e73]">
                      {item.initials}
                    </span>
                  )}
                  <div className="leading-tight">
                    <p className="text-[15px] font-semibold text-[#1d1d1f]">{item.name}</p>
                    <p className="text-[13px] text-[#6e6e73]">{item.role}</p>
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
