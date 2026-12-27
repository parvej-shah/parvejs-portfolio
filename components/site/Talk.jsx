"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import ReCaptcha from "@/components/ReCaptcha";
import Reveal from "@/components/Reveal";
import { person, talk } from "@/lib/site/content";

const field =
  "w-full rounded-xl border border-[#d2d2d7] bg-[#ffffff] px-4 py-3 text-[17px] text-[#1d1d1f] placeholder:text-[#86868b] outline-none transition-colors focus:border-[var(--site-accent)] focus:ring-4 focus:ring-[var(--site-accent)]/15 disabled:opacity-60";

export default function Talk() {
  const calLink = process.env.NEXT_PUBLIC_CAL_LINK || "parvejshah/15min";
  const calUrl = `https://cal.com/${calLink}`;
  // The iframe is shown straight away. The old page hid it until onLoad, which
  // can fire before hydration and left the calendar stuck on "Loading".
  const calEmbedUrl = `${calUrl}?embed=true&theme=light&layout=month_view`;

  return (
    <section className="site-white" id="talk">
      <div className="mx-auto max-w-[1024px] px-5 py-24 sm:py-32">
        <Reveal className="text-center">
          <h2 className="site-display text-[48px] sm:text-[72px]">{talk.heading}</h2>
          <p className="site-sub mx-auto mt-4 max-w-[560px] text-[21px] sm:text-[24px]">{talk.sub}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[17px]">
            <a href={`mailto:${person.email}`} className="site-link">
              Email me
            </a>
            <a href={calUrl} target="_blank" rel="noopener noreferrer" className="site-link">
              Open the calendar in Cal.com
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="site-tile overflow-hidden">
            <div className="px-8 pt-8">
              <h3 className="text-[24px] font-semibold tracking-tight text-[#1d1d1f]">Book a 15-minute call</h3>
              <p className="mt-1 text-[15px] text-[#6e6e73]">Pick a time that suits you. You'll get a meeting link by email.</p>
            </div>
            <iframe
              src={calEmbedUrl}
              title="Book a 15-minute call with Parvej Shah"
              className="mt-4 block h-[620px] w-full border-0"
              loading="lazy"
              allow="camera; microphone; autoplay; clipboard-write"
            />
          </Reveal>
          <Reveal delay={80} className="site-tile p-8">
            <MessageForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function MessageForm() {
  const recaptchaRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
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
          message: `[From the website]\n\n${form.message}`,
          time: new Date().toLocaleString(),
        },
        "8LIpWTqX7mHlzgWsK"
      );
      setStatus({ type: "success", message: "Thanks. Your message is on its way, and I'll reply soon." });
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus({ type: "error", message: `The message didn't send. Please try again, or email ${person.email}.` });
    }
    resetCaptcha();
    setLoading(false);
  };

  return (
    <form onSubmit={onSubmit} className="flex h-full flex-col gap-4" noValidate>
      <div>
        <h3 className="text-[24px] font-semibold tracking-tight text-[#1d1d1f]">Send a message</h3>
        <p className="mt-1 text-[15px] text-[#6e6e73]">A sentence or two is enough to start.</p>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-[13px] font-medium text-[#6e6e73]">Name</span>
        <input name="name" autoComplete="name" value={form.name} onChange={onChange} disabled={loading} className={field} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-medium text-[#6e6e73]">Email</span>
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
      <label className="block flex-1">
        <span className="mb-1.5 block text-[13px] font-medium text-[#6e6e73]">Message</span>
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={onChange}
          disabled={loading}
          className={`${field} min-h-[140px] resize-y`}
        />
      </label>

      <ReCaptcha
        ref={recaptchaRef}
        theme="light"
        onVerify={(t) => setToken(t)}
        onExpire={() => setToken("")}
      />

      <div role="status" aria-live="polite">
        {status.message ? (
          <p className={`text-[15px] ${status.type === "success" ? "text-[#1b8a5a]" : "text-[#c43d1e]"}`}>{status.message}</p>
        ) : null}
      </div>

      <button type="submit" disabled={loading} className="site-btn w-full disabled:opacity-60">
        {loading ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
