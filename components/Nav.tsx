"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const NAV_LINKS = [
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#routes", label: "Routes" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/90 backdrop-blur-md shadow-[0_1px_0_0_var(--color-line)]"
          : "bg-paper/0"
      }`}
    >
      <nav className="container-px mx-auto flex max-w-6xl items-center justify-between py-4">
        <Link href="/" aria-label="SwiftHaul home" className="shrink-0">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-navy-800 transition-colors hover:text-navy-900"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link
            href="/book"
            className="group relative inline-flex items-center overflow-hidden rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span className="relative z-10">Book a Delivery</span>
            <span className="absolute inset-0 -translate-x-full bg-yellow-500 transition-transform duration-300 group-hover:translate-x-0" />
            <span className="absolute inset-0 z-10 flex items-center justify-center text-navy-900 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover:delay-100">
              Book a Delivery
            </span>
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-navy-900 md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 top-[64px] z-40 origin-top bg-paper transition-all duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{
          height: open ? "calc(100dvh - 64px)" : "0",
          transform: open ? "scaleY(1)" : "scaleY(0.98)",
        }}
      >
        <ul className="container-px flex flex-col gap-1 pt-4">
          {NAV_LINKS.map((link, i) => (
            <li
              key={link.href}
              className={`transition-all duration-300 ${
                open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${i * 60 + 60}ms` : "0ms" }}
            >
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 text-lg font-medium text-navy-900"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="container-px mt-6">
          <Link
            href="/book"
            onClick={() => setOpen(false)}
            className="block rounded-full bg-yellow-500 px-6 py-4 text-center text-base font-semibold text-navy-900 shadow-lg shadow-yellow-500/30"
          >
            Book a Delivery
          </Link>
        </div>
      </div>
    </header>
  );
}
