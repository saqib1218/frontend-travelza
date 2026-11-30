const alone = [
  "Work out your own document checklist",
  "No second review of your forms",
  "Write your cover letter on your own",
  "Navigate biometrics independently",
  "Find answers across different sources",
];

const withUs = [
  "A personal document checklist",
  "Every form reviewed before submission",
  "Help presenting a clear cover letter",
  "Guidance on your biometric appointment",
  "Friendly 24/7 support",
];

export default function Compare() {
  return (
    <section className="bg-[var(--card-bg)]">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:py-24">
        {/* Heading */}
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-text)]">
            Less guesswork, more guidance
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-[1.15] tracking-tight text-[#0b2545] sm:text-4xl lg:whitespace-nowrap">
            You plan the trip. We help with the paperwork.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[13px] leading-relaxed text-[var(--muted-text)]">
            Practical support at every step — without promises about the
            decision.
          </p>
        </div>

        {/* Comparison card */}
        <div className="mt-10 grid w-full overflow-hidden rounded-xl lg:mt-14 lg:grid-cols-2">
          {/* Applying alone */}
          <div className="bg-white">
            <p className="border-b border-slate-100 px-6 py-5 text-[15px] font-semibold text-[#0b2545] sm:px-8">
              Applying alone
            </p>
            <ul>
              {alone.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border-b border-slate-100 px-6 py-4 text-[13px] text-[var(--muted-text)] last:border-b-0 sm:px-8 sm:py-5"
                >
                  <span aria-hidden="true" className="text-slate-400">
                    &times;
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* With Travelza */}
          <div className="bg-[#0b2545]">
            <p className="border-b border-white/10 px-6 py-5 text-[15px] font-semibold text-white sm:px-8">
              With Travelza
            </p>
            <ul>
              {withUs.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border-b border-white/10 px-6 py-4 text-[13px] font-medium text-white last:border-b-0 sm:px-8 sm:py-5"
                >
                  <span aria-hidden="true" className="text-emerald-400">
                    &#10003;
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mx-auto mt-8 max-w-4xl text-center text-[12px] leading-relaxed text-[var(--muted-text)] lg:whitespace-nowrap">
          Travelza is a private company, not a government agency. We prepare,
          check, and submit your application — you can also apply directly with
          the government.
        </p>
      </div>
    </section>
  );
}
