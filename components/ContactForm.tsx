"use client";

import { useState } from "react";
import Link from "next/link";

const inputCls =
  "h-11 w-full rounded-lg border border-gray-200 bg-white px-4 text-[13px] text-[#0b2545] placeholder:text-gray-400 outline-none transition-colors focus:border-[var(--accent)]";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  function set(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/queries`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      if (res.ok) {
        setStatus({
          ok: true,
          text: "Thank you — your enquiry has been received. We'll be in touch soon.",
        });
        setForm({ name: "", email: "", phone: "", topic: "", message: "" });
      } else {
        const data = await res.json();
        setStatus({
          ok: false,
          text: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setStatus({
        ok: false,
        text: "Unable to reach the server. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
      <div>
        <label className="mb-2 block text-[12px] font-semibold text-[#0b2545]">
          Full name *
        </label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Enter your full name"
          className={inputCls}
        />
      </div>
      <div>
        <label className="mb-2 block text-[12px] font-semibold text-[#0b2545]">
          Email address *
        </label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
          placeholder="Enter your email address"
          className={inputCls}
        />
      </div>
      <div>
        <label className="mb-2 block text-[12px] font-semibold text-[#0b2545]">
          Phone / WhatsApp (optional)
        </label>
        <input
          type="tel"
          value={form.phone}
          onChange={(e) => set("phone", e.target.value)}
          placeholder="Include your country code"
          className={inputCls}
        />
      </div>
      <div>
        <label className="mb-2 block text-[12px] font-semibold text-[#0b2545]">
          What can we help with? *
        </label>
        <select
          required
          value={form.topic}
          onChange={(e) => set("topic", e.target.value)}
          className={`${inputCls} ${form.topic ? "text-[#0b2545]" : "text-gray-500"}`}
        >
          <option value="" disabled>
            Select a topic
          </option>
          <option value="new-application">Starting a new application</option>
          <option value="existing-application">Question about an existing application</option>
          <option value="documents">Documents and requirements</option>
          <option value="consultation">Book a consultation</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="mb-2 block text-[12px] font-semibold text-[#0b2545]">
          Your message *
        </label>
        <textarea
          rows={5}
          required
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="Tell us a little about your enquiry..."
          className="w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-3 text-[13px] text-[#0b2545] placeholder:text-gray-400 outline-none transition-colors focus:border-[var(--accent)]"
        />
      </div>
      <div className="sm:col-span-2">
        <p className="text-[11px] text-[var(--muted-text)]">
          Please don&apos;t include passport details, payment information or
          sensitive documents in this message.
        </p>
        {status && (
          <p
            className={`mt-3 rounded-lg px-4 py-3 text-[12px] font-medium ${
              status.ok
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            {status.text}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="group mt-4 inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--cta-bg)] px-6 text-[13px] font-semibold text-[var(--cta-text)] transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send enquiry"}
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            &rarr;
          </span>
        </button>
        <p className="mt-3 text-[11px] text-[var(--muted-text)]">
          By sending this enquiry, you agree that Travelza may use your details
          to respond. Read our{" "}
          <Link href="/privacy-policy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
