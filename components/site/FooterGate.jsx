"use client";

import { usePathname } from "next/navigation";

/** Hides the public footer inside the admin dashboard. */
export default function FooterGate({ children }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return children;
}
