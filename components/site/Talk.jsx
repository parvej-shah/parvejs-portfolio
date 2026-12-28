"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import ReCaptcha from "@/components/ReCaptcha";
import Reveal from "@/components/Reveal";
import { person, talk } from "@/lib/site/content";

const field =
  "w-full rounded-[10px] border border-[#ddd6cb] bg-[#ffffff] px-4 py-3 text-[17px] text-[#12242a] placeholder:text-[#9fb1b4] outline-none transition-colors focus:border-[var(--site-accent)] focus:ring-4 focus:ring-[var(--site-accent)]/15 disabled:opacity-60";

export default function Talk({ tone = "white" }) {
  const calLink = process.env.NEXT_PUBLIC_CAL_LINK || "parvejshah/15min";
  const calUrl = `https://cal.com/${calLink}`;
  // The iframe is shown straight away. The old page hid it until onLoad, which
  // can fire before hydration and left the calendar stuck on "Loading".
  const calEmbedUrl = `${calUrl}?embed=true&theme=light&layout=month_view`;
  const [mode, setMode] = useState("call");
  // The form (and its spam check) mounts the first time it is chosen, then stays
  // mounted so a half-written message survives switching back and forth.
  const [formSeen, setFormSeen] = useState(false);

  const choose = (next) => {
    setMode(next);
    if (next === "message") setFormSeen(true);
  };

  const tabs = [
    { id: "call", label: "Book a call" },
    { id: "message", label: "Send a message" },
  ];

  return (
    <section className={tone === "gray" ? "site-gray" : "site-white"} id="talk">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="mx-auto max-w-[640px] text-center">
          <h2 className="site-display text-[56px] sm:text-[88px]">{talk.heading}</h2>
          <p className="mt-4 text-[19px] text-[#56656a] sm:text-[21px]">{talk.sub}</p>

          <div
            role="tablist"
            aria-label="How would you like to reach me?"
            className="mx-auto mt-10 grid w-full max-w-[400px] grid-cols-2 rounded-full border border-[#ddd6cb] bg-[#fbfaf7] p-1"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`talk-tab-${tab.id}`}
                aria-selected={mode === tab.id}
                aria-controls={`talk-panel-${tab.id}`}
                onClick={() => choose(tab.id)}
                className={`min-h-[44px] rounded-full px-4 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] ${
                  mode === tab.id ? "bg-[#12242a] text-[#fbfaf7]" : "text-[#56656a] hover:text-[#12242a]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-12">
          <div
            role="tabpanel"
            id="talk-panel-call"
            aria-labelledby="talk-tab-call"
            hidden={mode !== "call"}
            className="site-tile mx-auto max-w-[1000px] overflow-hidden"
          >
            <iframe
              src={calEmbedUrl}
              title="Book a 15-minute call with Parvej Shah"
              className="block h-[1080px] w-full border-0 md:h-[680px]"
              loading="lazy"
              allow="camera; microphone; autoplay; clipboard-write"
            />
          </div>
          <div
            role="tabpanel"
            id="talk-panel-message"
            aria-labelledby="talk-tab-message"
            hidden={mode !== "message"}
            className="site-tile mx-auto min-w-0 max-w-[560px] p-5 sm:p-10"
          >
            {formSeen ? <MessageForm /> : null}
          </div>
        </div>

        <p className="mt-8 text-center text-[15px] text-[#56656a]">
          Or email{" "}
          <a href={`mailto:${person.email}`} className="site-link">
            {person.email}
          </a>
        </p>
      </div>
    </section>
  );
}

function MessageForm() {
  const recaptchaRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", callVolume: "", message: "" });
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetCaptcha = () => {
    recaptchaRef.current?.reset();
    setToken("");
  };

  const validate = () => {
    if (form.name.trim().length < 2) return "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Please add a valid email address.";
    if (form.message.trim().length < 10) return "Please write a sentence or two about your calls.";
    if (!token) return "Please complete the reCAPTCHA check.";
    return "";
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setStatus({ type: "error", message: problem });
      return;
    }
    setStatus({ type: "", message: "" });
    setLoading(true);

    try {
      const res = await fetch("/api/contact/verify-recaptcha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus({ type: "error", message: data.error || "The reCAPTCHA check failed. Please try again." });
        resetCaptcha();
        setLoading(false);
        return;
      }
    } catch {
      setStatus({ type: "error", message: "Couldn't verify the reCAPTCHA. Please check your connection and try again." });
      setLoading(false);
      return;
    }

    try {
      await emailjs.send(
        "service_rfz5bb9",
        "template_o9ck4y9",
        {
          name: form.name,
          email: form.email,
          message: `[From the website]\nCompany: ${form.company || "-"}\nPhone/WhatsApp: ${form.phone || "-"}\nCalls per day: ${form.callVolume || "-"}\n\n${form.message}`,
          time: new Date().toLocaleString(),
        },
        "8LIpWTqX7mHlzgWsK"
      );
      setStatus({ type: "success", message: "Thanks. Your message is on its way, and I'll reply soon." });
      setForm({ name: "", email: "", company: "", phone: "", callVolume: "", message: "" });
    } catch {
      setStatus({ type: "error", message: `The message didn't send. Please try again, or email ${person.email}.` });
    }
    resetCaptcha();
    setLoading(false);
  };

  return (
    <form onSubmit={onSubmit} className="flex h-full flex-col gap-5" noValidate>
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-medium text-[#56656a]">Name</span>
        <input name="name" autoComplete="name" value={form.name} onChange={onChange} disabled={loading} className={field} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-medium text-[#56656a]">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={onChange}
          disabled={loading}
          className={field}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-medium text-[#56656a]">Company (optional)</span>
        <input name="company" autoComplete="organization" value={form.company} onChange={onChange} disabled={loading} className={field} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[#56656a]">Phone / WhatsApp (optional)</span>
          <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={onChange} disabled={loading} className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[#56656a]">Calls per day (optional)</span>
          <input name="callVolume" inputMode="numeric" placeholder="e.g. 100" value={form.callVolume} onChange={onChange} disabled={loading} className={field} />
        </label>
      </div>
      <label className="block flex-1">
        <span className="mb-1.5 block text-[13px] font-medium text-[#56656a]">Message</span>
        <textarea
          name="message"
          rows={5}
          placeholder="A sentence or two about the calls your team makes."
          value={form.message}
          onChange={onChange}
          disabled={loading}
          className={`${field} min-h-[140px] resize-y`}
        />
      </label>

      <div className="recaptcha-fit min-w-0 max-w-full">
        <ReCaptcha
          ref={recaptchaRef}
          theme="light"
          onVerify={(t) => setToken(t)}
          onExpire={() => setToken("")}
        />
      </div>

      <div role="status" aria-live="polite">
        {status.message ? (
          <p className={`text-[15px] ${status.type === "success" ? "text-[#1b8a5a]" : "text-[#c43d1e]"}`}>{status.message}</p>
        ) : null}
      </div>

      <p className="text-[14px] text-[#56656a]">Your details are only used to reply to this message.</p>
      <button type="submit" disabled={loading} className="site-btn w-full disabled:opacity-60">
        {loading ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
