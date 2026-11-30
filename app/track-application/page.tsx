"use client";

import { useState } from "react";
import Link from "next/link";

const stages = [
  {
    num: "01",
    title: "In preparation",
    desc: "We're organising the information and documents needed for your application.",
  },
  {
    num: "02",
    title: "Under review",
    desc: "Your application details and supporting documents are being checked by our team.",
  },
  {
    num: "03",
    title: "Submitted",
    desc: "Your application has been submitted. Any further requirements or decisions come from the relevant authority.",
  },
];

export default function TrackApplicationPage() {
  const [trackingId, setTrackingId] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/applications/track/${trackingId}`
      );
      if (res.ok) {
        const data = await res.json();
        setStatus(`Status: ${data.status}`);
      } else {
        setStatus("Application not found.");
      }
    } catch {
      setStatus("Unable to fetch status. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0b2545]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            Track your application
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl">
            Your progress.
            <br />
            A little more clarity.
          </h1>
          <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-[var(--stats-label)]">
            Check the progress of your application with Travelza using your
            reference and the email address you shared with us.
          </p>
          <p className="mt-4 text-[12px] font-medium text-[var(--stats-label)]">
            Travelza service updates — not a government tracking service.
          </p>
        </div>
      </section>

      {/* Form + help */}
      <section className="bg-[var(--card-bg)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1.6fr_1fr] lg:gap-12 lg:py-16">
          {/* Track form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl bg-white p-6 shadow-sm sm:p-9"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
              Your Travelza reference
            </p>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0b2545] sm:text-3xl">
              Find your application.
            </h2>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-[var(--muted-text)]">
              Enter the details associated with your application. Both fields
              are required.
            </p>

            <div className="mt-7">
              <label
                htmlFor="trackingId"
                className="mb-2 block text-[12px] font-semibold text-[#0b2545]"
              >
                Travelza reference *
              </label>
              <input
                id="trackingId"
                type="text"
                required
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="Enter your Travelza reference"
                className="h-11 w-full rounded-lg border border-gray-200 bg-white px-4 text-[13px] text-[#0b2545] placeholder:text-gray-400 outline-none transition-colors focus:border-[var(--accent)]"
              />
              <p className="mt-2 text-[11px] text-[var(--muted-text)]">
                Use the reference shared by your Travelza consultant.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group mt-7 inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--cta-bg)] px-6 text-[13px] font-semibold text-[var(--cta-text)] transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Checking..." : "Track application"}
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </button>

            {status && (
              <p className="mt-5 rounded-lg bg-[var(--card-bg-accent)] px-4 py-3 text-[13px] font-medium text-[#0b2545]">
                {status}
              </p>
            )}

            <p className="mt-6 text-[11px] leading-relaxed text-[var(--muted-text)]">
              Only look up your own application or one you&apos;re authorised
              to manage. Never share passwords or payment details here.
            </p>
          </form>

          {/* Help column */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
              A little help
            </p>
            <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0b2545]">
              Not sure where to look?
            </h3>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[var(--muted-text)]">
              Check the messages or emails you&apos;ve received from Travelza
              for your application reference.
            </p>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[var(--muted-text)]">
              Use your Travelza reference, not a government application number
              or passport number.
            </p>

            <div className="mt-7 rounded-xl bg-[var(--card-bg-accent)] p-6 sm:p-7">
              <h4 className="text-[15px] font-bold text-[#0b2545]">
                Can&apos;t find your details?
              </h4>
              <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-[#0b2545]/70">
                Our team can help you locate your reference or confirm which
                email address to use.
              </p>
              <Link
                href="/contact"
                className="group mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0b2545] transition-colors hover:text-[var(--accent)]"
              >
                Contact our team
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stages guide */}
      <section className="bg-[var(--background)]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            Understanding your updates
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0b2545] sm:text-3xl">
            Know what each stage means.
          </h2>
          <p className="mt-4 max-w-lg text-[13px] leading-relaxed text-[var(--muted-text)]">
            A guide to the stages you may see — your own progress appears
            after lookup.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {stages.map((s) => (
              <div
                key={s.num}
                className="rounded-xl bg-[var(--card-bg)] p-6 sm:p-7"
              >
                <p className="text-[11px] font-semibold text-[var(--muted-text)]">
                  {s.num}
                </p>
                <h3 className="mt-4 text-[15px] font-bold text-[#0b2545]">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-[var(--muted-text)]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-[var(--card-bg-accent)] px-6 py-4">
            <p className="text-[12px] font-semibold leading-relaxed text-[#0b2545]">
              A submitted status is not an approval. Travelza does not make
              government decisions or guarantee processing times.
            </p>
          </div>
        </div>
      </section>

      {/* Help strip */}
      <section className="bg-[#0b2545]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 lg:grid-cols-[1.6fr_1fr] lg:py-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
              Still need a hand?
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              You don&apos;t have to work it out alone.
            </h2>
            <p className="mt-4 max-w-md text-[13px] leading-relaxed text-[var(--stats-label)]">
              If your details aren&apos;t recognised or you have a question about
              an update, speak with our team. We&apos;re here in Urdu and
              English.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <Link
              href="/contact"
              className="group inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--cta-bg)] px-6 text-[13px] font-semibold text-[var(--cta-text)] transition-opacity hover:opacity-90"
            >
              Contact our team
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[11px] leading-relaxed text-[var(--stats-label)]">
              Have your Travelza reference ready if you have one. Please
              don&apos;t send sensitive documents over an enquiry form.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
