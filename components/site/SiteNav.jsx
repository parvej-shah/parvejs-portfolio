"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site/content";

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-[#ffffff]/80 backdrop-blur-xl backdrop-saturate-150">
      <nav className="mx-auto flex h-12 max-w-[1024px] items-center justify-between px-5 text-[13px] text-[#1d1d1f]">
        <Link href="/" className="text-[15px] font-semibold tracking-tight" aria-label="Parvej Shah, home">
          Parvej Shah
        </Link>

        <div className="hidden items-center gap-8 sm:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors hover:text-[#1d1d1f] ${active ? "text-[#1d1d1f]" : "text-[#1d1d1f]/70"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/#talk"
            className="rounded-full bg-[var(--site-accent)] px-3.5 py-1 text-[13px] text-[#ffffff] transition-colors hover:bg-[var(--site-accent-dark)]"
          >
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
              className={`absolute left-0 h-px w-full bg-[#1d1d1f] transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 h-px w-full bg-[#1d1d1f] transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </nav>

      {open ? (
        <div className="border-t border-black/[0.06] bg-[#ffffff] px-5 pb-8 pt-4 sm:hidden">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-2 text-[28px] font-semibold tracking-tight text-[#1d1d1f]">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#talk" className="block py-2 text-[28px] font-semibold tracking-tight text-[var(--site-accent)]">
                Book a call
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
