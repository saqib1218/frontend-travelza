import Image from "next/image";
import h2 from "@/app/images/h2.svg";

const steps = [
  {
    num: "01",
    title: "Free consultation",
    desc: "Tell us about your passport, travel plans and circumstances. We'll explain your options and the support available.",
  },
  {
    num: "02",
    title: "Prepare and review",
    desc: "Follow your personal checklist. We help organise your documents, check your forms and prepare your application.",
  },
  {
    num: "03",
    title: "Submission and next steps",
    desc: "We submit your application and explain any next steps, including biometrics if required. The government decides.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[var(--background)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-24">
        {/* Left intro + image */}
        <div className="flex min-w-0 flex-col">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
            How it works
          </p>
          <h2 className="mt-4 max-w-sm text-3xl font-bold leading-[1.15] tracking-tight text-[#0b2545] sm:text-4xl">
            A clear path, from
            <br />
            the first
            <br />
            conversation.
          </h2>
          <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-[var(--muted-text)]">
            Three simple steps, with someone to turn to along the way.
          </p>
          <div className="relative mt-8 min-h-[220px] flex-1 overflow-hidden rounded-xl">
            <Image
              src={h2}
              alt="London, United Kingdom"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>

        {/* Right steps */}
        <div className="flex min-w-0 flex-col justify-between gap-4 lg:gap-5">
          {steps.map((s) => (
            <div
              key={s.num}
              className="flex gap-5 rounded-xl bg-[var(--card-bg)] p-6 sm:p-8"
            >
              <span className="shrink-0 text-2xl font-semibold text-[var(--accent)] sm:text-3xl">
                {s.num}
              </span>
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-[#0b2545]">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[var(--muted-text)]">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
