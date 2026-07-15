"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Collections", href: "/collections" },
  { label: "Gallery",     href: "/gallery" },
  { label: "About",       href: "/about" },
  { label: "Stores",      href: "/stores" },
  { label: "Contact",     href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const textCol  = scrolled ? "text-[#1A1210]" : "text-white";
  const logoCol  = scrolled ? "text-[#1A1210]" : "text-white";

  return (
    <>
      {/* ── Desktop / Mobile bar ─────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled ? "nav-scrolled" : ""
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16">
          <div className="flex items-center justify-between h-[60px] sm:h-[72px] relative">

            {/* LEFT NAV (desktop) */}
            <nav className="hidden lg:flex items-center gap-7 xl:gap-10">
              {NAV.slice(0, 3).map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`text-[10px] tracking-[3px] uppercase font-normal link-gold transition-colors duration-300 ${textCol}`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* LOGO — centered */}
            <Link
              href="/"
              className={`absolute left-1/2 -translate-x-1/2 font-display text-[22px] sm:text-[26px] tracking-[8px] uppercase font-light transition-colors duration-300 whitespace-nowrap ${logoCol}`}
            >
              QOYA
            </Link>

            {/* RIGHT NAV (desktop) */}
            <div className="hidden lg:flex items-center gap-7 xl:gap-10">
              {NAV.slice(3).map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`text-[10px] tracking-[3px] uppercase font-normal link-gold transition-colors duration-300 ${textCol}`}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className={`text-[9px] tracking-[3px] uppercase border px-5 py-2.5 transition-all duration-300 ${
                  scrolled
                    ? "border-[#1A1210] text-[#1A1210] hover:bg-[#1A1210] hover:text-white"
                    : "border-white/70 text-white hover:bg-white hover:text-[#1A1210]"
                }`}
              >
                Request a Quote
              </Link>
            </div>

            {/* HAMBURGER (mobile) */}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className={`lg:hidden ml-auto transition-colors duration-300 p-1 ${textCol}`}
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile full-screen menu ───────────────────────────────────────── */}
      <div
        className={`fixed inset-0 z-[60] bg-[#1A1210] flex flex-col transition-all duration-500 lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Close row */}
        <div className="flex items-center justify-between px-5 h-[60px]">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="font-display text-white text-xl tracking-[6px] uppercase font-light"
          >
            QOYA
          </Link>
          <button onClick={() => setOpen(false)} className="text-white/70 p-1">
            <X size={21} />
          </button>
        </div>

        {/* Links */}
        <nav className="flex flex-col items-center justify-center flex-1 gap-8 pb-16">
          {NAV.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-display text-white/90 text-3xl font-light tracking-widest hover:text-[#B8925A] transition-colors"
              style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 border border-[#B8925A] text-[#B8925A] text-[9px] tracking-[3px] uppercase px-8 py-3.5 hover:bg-[#B8925A] hover:text-white transition-all"
          >
            Request a Quote
          </Link>
        </nav>

        {/* Bottom socials */}
        <div className="flex justify-center gap-8 pb-10 text-[9px] tracking-[3px] uppercase text-white/30">
          <a href="#" className="hover:text-white/60 transition-colors">Instagram</a>
          <a href="#" className="hover:text-white/60 transition-colors">Facebook</a>
          <a href="#" className="hover:text-white/60 transition-colors">WhatsApp</a>
        </div>
      </div>
    </>
  );
}
