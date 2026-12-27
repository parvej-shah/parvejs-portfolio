"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

// The hill illustration from getminions.ai's footer (Minions.AI's own art),
// five ridges that climb into place as the footer scrolls in. Reduced motion
// gets the finished picture.
const CLIMB = [30, 60, 95, 140, 200];

export default function FooterHills() {
  const box = useRef(null);
  const ridges = useRef([]);

  useEffect(() => {
    const el = box.current?.closest("footer");
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const place = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the footer's top meets the bottom of the screen, 1 when its end does.
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh - rect.top) / Math.max(1, rect.height)));
      ridges.current.forEach((r, i) => {
        if (r) r.style.transform = `translate3d(0, ${(1 - p) * CLIMB[i]}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };
    place();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={box}
      aria-hidden="true"
      className="absolute bottom-0 left-1/2 -z-10 aspect-[2400/1100] w-[max(100%,62rem)] -translate-x-1/2"
    >
      {CLIMB.map((_, i) => (
        <div key={i} ref={(n) => (ridges.current[i] = n)} className="absolute inset-0 will-change-transform">
          <Image src={`/images/footer-hills/${i}.webp`} alt="" fill sizes="max(100vw, 62rem)" />
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#12242a] from-25% to-transparent" />
    </div>
  );
}
