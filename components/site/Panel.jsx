import Reveal from "@/components/Reveal";

/**
 * Full-width band. Tone alternates white / gray down the page; the change of
 * background is the only separator, Apple-style.
 */
export function Panel({ tone = "white", id, className = "", inner = "", width = "wide", children }) {
  const max = width === "narrow" ? "max-w-[720px]" : width === "full" ? "max-w-[1200px]" : "max-w-[1024px]";
  return (
    <section id={id} className={`${tone === "gray" ? "site-gray" : "site-white"} ${className}`}>
      <div className={`mx-auto ${max} px-5 py-24 sm:py-32 ${inner}`}>{children}</div>
    </section>
  );
}

export function Note({ id, dark = false }) {
  if (!id) return null;
  return (
    <sup className="ml-0.5 text-[0.45em] font-normal align-super">
      <a href={`#note-${id}`} className={`no-underline ${dark ? "text-[#86868b] hover:text-[#f5f5f7]" : "text-[#6e6e73] hover:text-[#1d1d1f]"}`} aria-label={`Footnote ${id}`}>
        {id}
      </a>
    </sup>
  );
}

export { Reveal };
