"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/app/images/tlogo.svg";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/track-application", label: "Track Application" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--header-border)] bg-[var(--header-bg)]">
      <nav className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        {/* Logo — left */}
        <Link href="/" aria-label="TravelZa home">
          <Image src={logo} alt="Travelza" height={49} priority />
        </Link>

        {/* Nav links — centered, 30px gap */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[30px] lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[13px] font-medium leading-[145%] text-[var(--nav-link)] transition-colors hover:text-[var(--nav-link-hover)]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA button — right */}
        <Link
          href="/apply"
          className="hidden h-12 items-center justify-center rounded-xl border border-[var(--btn-border)] bg-[var(--btn-bg)] px-[22px] py-[13px] text-[13px] font-medium leading-[145%] text-[var(--btn-text)] transition-colors hover:bg-[var(--nav-link)] hover:text-white lg:inline-flex lg:w-[161px]"
        >
          Start Application
        </Link>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--btn-border)] text-[var(--btn-text)] lg:hidden"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-[var(--header-border)] bg-[var(--header-bg)] px-5 pb-6 pt-3 lg:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-[13px] font-medium leading-[145%] text-[var(--nav-link)] transition-colors hover:text-[var(--nav-link-hover)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/apply"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-xl border border-[var(--btn-border)] bg-[var(--btn-bg)] px-[22px] py-[13px] text-[13px] font-medium leading-[145%] text-[var(--btn-text)]"
          >
            Start Application
          </Link>
        </div>
      )}
    </header>
  );
}
