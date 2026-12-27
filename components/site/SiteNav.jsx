"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site/content";

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  // While the phone menu is open: Escape closes it and the page behind it
  // doesn't scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-[#ddd6cb]/70 bg-[#fbfaf7]/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 text-[15px] sm:px-8 text-[#12242a]">
        <Link href="/" className="site-display text-[24px]" aria-label="Parvej Shah, home">
          Parvej Shah
        </Link>

        <div className="hidden items-center gap-6 sm:flex lg:gap-8">
          {nav.map((item) => {
            const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`py-2 transition-colors hover:text-[#12242a] ${active ? "text-[#12242a]" : "text-[#12242a]/65"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/#talk" className="site-link py-2 text-[15px]">
            Book a call
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 flex size-11 items-center justify-center sm:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-[18px]">
            <span
              className={`absolute left-0 h-px w-full bg-[#12242a] transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 h-px w-full bg-[#12242a] transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </nav>

      {open ? (
        <div className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-black/[0.06] bg-[#fbfaf7] px-5 pb-8 pt-4 sm:hidden">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="site-display block py-2 text-[36px]">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#talk" onClick={() => setOpen(false)} className="site-display block py-2 text-[36px] italic !text-[var(--site-accent)]">
                Book a call
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
