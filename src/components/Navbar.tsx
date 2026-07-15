"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const LEFT_LINKS  = [
  { label: "Collections", href: "/collections" },
  { label: "Gallery",     href: "/gallery" },
  { label: "About",       href: "/about" },
];
const RIGHT_LINKS = [
  { label: "Stores",   href: "/stores" },
  { label: "Contact",  href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const base = "transition-all duration-500";
  const bg   = scrolled
    ? "bg-[#FAF8F3]/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(28,21,16,0.08)]"
    : "bg-transparent";

  const textCol = scrolled ? "text-[#1C1510]" : "text-white";

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 ${base} ${bg}`}>
        <nav className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 flex items-center justify-between h-16 sm:h-20">

          {/* LEFT */}
          <ul className="hidden lg:flex items-center gap-8">
            {LEFT_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`text-[10px] tracking-[3px] uppercase font-light link-gold ${textCol}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* LOGO — centered */}
          <Link
            href="/"
            className={`font-display text-2xl sm:text-3xl font-light tracking-[6px] uppercase absolute left-1/2 -translate-x-1/2 ${textCol}`}
          >
            QOYA
          </Link>

          {/* RIGHT */}
          <div className="hidden lg:flex items-center gap-8">
            {RIGHT_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-[10px] tracking-[3px] uppercase font-light link-gold ${textCol}`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className={`text-[9px] tracking-[3px] uppercase border px-5 py-2.5 transition-all duration-300 ${
                scrolled
                  ? "border-[#1C1510] text-[#1C1510] hover:bg-[#1C1510] hover:text-white"
                  : "border-white text-white hover:bg-white hover:text-[#1C1510]"
              }`}
            >
              Request a Quote
            </Link>
          </div>

          {/* MOBILE HAMBURGER */}
          <button
            className={`lg:hidden ml-auto ${textCol}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-40 bg-[#FAF8F3] flex flex-col items-center justify-center gap-8 transition-all duration-500 lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <Link href="/" className="font-display text-4xl tracking-[8px] text-[#1C1510] mb-4" onClick={() => setOpen(false)}>
          QOYA
        </Link>
        {[...LEFT_LINKS, ...RIGHT_LINKS].map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="text-[11px] tracking-[4px] uppercase text-[#1C1510] hover:text-[#B8935A] transition-colors"
          >
            {l.label}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={() => setOpen(false)}
          className="mt-4 border border-[#1C1510] text-[#1C1510] text-[9px] tracking-[3px] uppercase px-8 py-3 hover:bg-[#1C1510] hover:text-white transition-all"
        >
          Request a Quote
        </Link>
      </div>
    </>
  );
}
