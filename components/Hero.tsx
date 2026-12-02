import Image from "next/image";
import Link from "next/link";
import hero from "@/app/images/hero.svg";
import countries from "../lib/countries";

const stats = [
  { value: "Expert", label: "Visa Assistance" },
  { value: "Direct", label: "Status Tracking" },
  { value: "24/7", label: "Support" },
  { value: "4.9 / 5", label: "Google rating" },
];

export default function Hero() {
  return (
    <section className="w-full">
      <div className="overflow-hidden bg-[var(--hero-bg)]">
        {/* Top: text + image */}
        <div className="relative grid lg:min-h-[600px] lg:grid-cols-2">
          {/* Left copy — aligns with header logo via same container offset */}
          <div className="min-w-0 px-5 pb-48 pt-10 sm:px-10 lg:pb-52 lg:pl-[max(20px,calc((100vw-1280px)/2+20px))] lg:pr-16 lg:pt-24">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--eyebrow)]">
              Travel, with a clearer plan
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-[var(--hero-text)] sm:text-[44px] lg:text-[clamp(40px,3.6vw,56px)]">
              Your travel plans,
              <br />
              supported by
              <br />
              expert consultants
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[var(--hero-subtext)]">
              Personal consultancy for your UK, KSA &amp; Turkey travel plans,
              from paperwork to application submission.
            </p>
            <p className="mt-8 text-[12px] font-medium text-[var(--hero-subtext)]">
              Private consultancy. Not a government agency.
            </p>
          </div>

          {/* Right image (text already baked into hero.svg) */}
          <div className="relative min-w-0 min-h-[280px] overflow-hidden sm:min-h-[360px] lg:min-h-0">
            <Image
              src={hero}
              alt="London, United Kingdom"
              fill
              unoptimized
              priority
              className="object-cover"
            />
          </div>

          {/* Finder card — overlaps both panels */}
          <div className="absolute inset-x-4 bottom-4 sm:inset-x-8 sm:bottom-6 lg:bottom-6 lg:left-[max(20px,calc((100vw-1280px)/2+20px))] lg:right-[max(20px,calc((100vw-1280px)/2+20px))]">
            <div className="grid grid-cols-1 gap-4 rounded-xl bg-white p-4 shadow-lg sm:p-5 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
              <label className="block min-w-0">
                <span className="mb-1.5 block text-[11px] font-medium text-slate-500">
                  Your passport
                </span>
                <select className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-3.5 py-3 pr-8 text-[13px] font-medium text-[#0b2545] outline-none focus:border-[#f4a261] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2210%22%20height%3D%226%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M1%201l4%204%204-4%22%20stroke%3D%22%230B2545%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[right_12px_center] bg-no-repeat">
                  <option>Select country</option>
                  {countries.map(([name, flag]) => (
                    <option key={name} value={name}>
                      {flag} {name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block min-w-0">
                <span className="mb-1.5 block text-[11px] font-medium text-slate-500">
                  Purpose of visit
                </span>
                <select className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-3.5 py-3 pr-8 text-[13px] font-medium text-[#0b2545] outline-none focus:border-[#f4a261] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2210%22%20height%3D%226%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M1%201l4%204%204-4%22%20stroke%3D%22%230B2545%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[right_12px_center] bg-no-repeat">
                  <option>Tourism</option>
                  <option>Business</option>
                  <option>Family visit</option>
                </select>
              </label>
              <Link
                href="/apply"
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-6 text-[13px] font-semibold text-[var(--cta-text)] transition-opacity hover:opacity-90"
              >
                Check What I Need
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom stats strip */}
        <div className="bg-[var(--stats-bg)]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-5 py-7 sm:px-10 md:flex md:items-center md:justify-between">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-lg font-bold text-[var(--stats-value)]">
                {s.value}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[var(--stats-label)]">
                {s.label}
              </p>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
