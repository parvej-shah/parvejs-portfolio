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

  return (
    <section className={tone === "gray" ? "site-gray" : "site-white"} id="talk">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="site-display text-[56px] sm:text-[88px]">{talk.heading}</h2>
          <a href={`mailto:${person.email}`} className="site-link text-[16px] lg:justify-self-end">
            {person.email}
          </a>
        </Reveal>

        {/* The calendar gets the full width, so Cal.com shows the month and the
            free times side by side without scrolling inside the box. */}
        <div className="mt-14 grid gap-4">
          <Reveal className="site-tile overflow-hidden">
            <div className="px-5 pt-6 sm:px-8 sm:pt-8">
              <h3 className="site-display text-[30px]">Book a 15-minute call</h3>
              
            </div>
            <iframe
              src={calEmbedUrl}
              title="Book a 15-minute call with Parvej Shah"
              className="mt-4 block h-[1080px] w-full border-0 md:h-[700px]"
              loading="lazy"
              allow="camera; microphone; autoplay; clipboard-write"
            />
          </Reveal>
          <Reveal delay={80} className="site-tile min-w-0 p-5 sm:p-8 lg:max-w-[720px]">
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
        <h3 className="site-display text-[30px]">Send a message</h3>
      </div>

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
      <label className="block flex-1">
        <span className="mb-1.5 block text-[13px] font-medium text-[#56656a]">Message</span>
        <textarea
          name="message"
          rows={5}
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

      <button type="submit" disabled={loading} className="site-btn w-full disabled:opacity-60">
        {loading ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
