/**
 * Product illustration for the hero: what a Minions.AI call looks like.
 * Built in code so it stays crisp and light; it is not a recording of a real call.
 */
export default function CallCard() {
  return (
    <div className="mx-auto w-full max-w-[380px]" aria-hidden="true">
      <div className="rounded-[36px] bg-[#f3efe8] p-3 shadow-[0_40px_80px_-48px_rgba(0,0,0,0.35)]">
        <div className="rounded-[14px] bg-[#ffffff] p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-[var(--site-accent)] text-[15px] font-semibold text-[#ffffff]">
                P
              </span>
              <div className="leading-tight">
                <p className="text-[15px] font-semibold text-[#12242a]">Priya</p>
                <p className="text-[12px] text-[#56656a]">AI voice agent · Minions.AI</p>
              </div>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-[#f3efe8] px-2.5 py-1 text-[12px] text-[#12242a] tabular-nums">
              <span className="size-1.5 rounded-full bg-[#1b8a5a]" />
              On a call
            </span>
          </div>

          <div className="mt-5 space-y-2.5 text-[14px] leading-snug">
            <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-[#f3efe8] px-3.5 py-2.5 text-[#12242a]">
              জি, আমি প্রিয়া, একটা এআই অ্যাসিস্ট্যান্ট।
            </p>
            <p className="ml-auto max-w-[80%] rounded-2xl rounded-tr-md bg-[var(--site-accent)] px-3.5 py-2.5 text-[#ffffff]">
              Is my order out for delivery?
            </p>
            <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-[#f3efe8] px-3.5 py-2.5 text-[#12242a]">
              Let me check the delivery status for you.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#e5e5ea] pt-4 text-center text-[11px] text-[#56656a]">
            <span>Answers</span>
            <span>Checks</span>
            <span>Hands over</span>
          </div>
        </div>
      </div>
    </div>
  );
}
