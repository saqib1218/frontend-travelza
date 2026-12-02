import Link from "next/link";
import Image from "next/image";
import logo from "@/app/images/tlogo.svg";
import waMeUrl from "../lib/whatsapp";

const services = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/track-application", label: "Track Application" },
  { href: "/contact", label: "Book a consultation" },
];

const company = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
  { href: "/apply", label: "Start Application" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:py-16">
        {/* Top: brand + link columns */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" aria-label="TravelZa home">
              <Image src={logo} alt="Travelza" height={40} />
            </Link>
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-[var(--muted-text)]">
              Travelza is a private consultancy built around clear
              communication, thoughtful guidance and personal service.
            </p>
            <p className="mt-4 text-[12px] font-medium text-[var(--muted-text)]">
              A people-first company. Here to help.
            </p>
          </div>

          {/* Our services */}
          <div>
            <p className="text-[13px] font-semibold text-[#0b2545]">
              Our services
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              {services.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[13px] text-[var(--muted-text)] transition-colors hover:text-[var(--accent)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Travelza */}
          <div>
            <p className="text-[13px] font-semibold text-[#0b2545]">Travelza</p>
            <ul className="mt-4 flex flex-col gap-3">
              {company.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[13px] text-[var(--muted-text)] transition-colors hover:text-[var(--accent)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Let's talk */}
          <div>
            <p className="text-[13px] font-semibold text-[#0b2545]">
              Let&apos;s talk
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={waMeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] text-[var(--muted-text)] transition-colors hover:text-[var(--accent)]"
                >
                  Chat on WhatsApp
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </li>
              <li className="text-[13px] text-[var(--muted-text)]">
                24/7 Support
              </li>
              <li className="text-[13px] text-[var(--muted-text)]">
                Consultations by appointment
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-[var(--header-border)]" />

        {/* Disclaimer box */}
        <div className="mt-8 rounded-xl bg-[var(--card-bg)] px-6 py-5 sm:px-8">
          <p className="text-[12px] font-semibold leading-relaxed text-[#0b2545]">
            Travelza is a private company, not a government agency. We prepare,
            check, and submit your application — you can also apply directly
            with the government.
          </p>
          <p className="mt-2 text-[12px] leading-relaxed text-[var(--muted-text)]">
            We are independent of the UK Government. All application decisions
            rest with the government; approval is never guaranteed.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-[11px] text-[var(--muted-text)]">
            &copy; {new Date().getFullYear()} Travelza. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-[11px] text-[var(--muted-text)]">
            <Link href="/privacy-policy" className="transition-colors hover:text-[var(--accent)]">
              Privacy Policy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link href="/terms" className="transition-colors hover:text-[var(--accent)]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
