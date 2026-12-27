// Small label that says what kind of case study this is: production, pilot,
// demo or in testing. The file behind the case studies asks that every case
// keeps its label, so it shows on every card and page.
export default function CaseStudyLabel({ label, dark = false }) {
  const live = /production|live/i.test(label);
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-[6px] border px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] ${
        dark ? "border-[#2a3d43] text-[#c9d4d5]" : "border-[#ddd6cb] text-[#12242a]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${live ? "bg-[#1b8a5a]" : dark ? "bg-[#9fb1b4]" : "bg-[#56656a]"}`}
      />
      {label}
    </span>
  );
}
