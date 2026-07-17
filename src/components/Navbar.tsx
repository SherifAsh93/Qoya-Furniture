"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Collections", href: "/collections" },
  { label: "Gallery",     href: "/gallery" },
  { label: "About",       href: "/about" },
  { label: "Stores",      href: "/stores" },
  { label: "Contact",     href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close menu on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      {/* ── Top Bar ─────────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50" style={{ background: "#1A1410" }}>
        <div className="max-w-[1600px] mx-auto px-5 sm:px-10 md:px-16">
          <div className="flex items-center h-[68px] sm:h-[76px] relative">

            {/* HAMBURGER — mobile left */}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Open menu"
              className="lg:hidden text-white/70 hover:text-white transition-colors p-1 z-10"
            >
              <Menu size={24} />
            </button>

            {/* LEFT NAV — desktop only */}
            <nav className="hidden lg:flex items-center gap-10 xl:gap-14">
              {NAV.slice(0, 2).map((l) => (
                <Link key={l.href} href={l.href}
                  className="text-[9px] tracking-[3.5px] uppercase text-[#C8B9A8]/65 hover:text-[#C8B9A8] transition-colors duration-300">
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* LOGO — centered, with subtle warm glow backing */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
              style={{ background: "rgba(184,146,90,0.08)", padding: "6px 20px" }}
            >
              <Image
                src="/logo.png"
                alt="QOYA Furniture"
                width={140}
                height={56}
                className="h-[52px] sm:h-[60px] w-auto object-contain block"
                priority
              />
            </Link>

            {/* RIGHT NAV — desktop only */}
            <div className="hidden lg:flex items-center gap-10 xl:gap-14 ml-auto">
              {NAV.slice(2).map((l) => (
                <Link key={l.href} href={l.href}
                  className="text-[9px] tracking-[3.5px] uppercase text-[#C8B9A8]/65 hover:text-[#C8B9A8] transition-colors duration-300">
                  {l.label}
                </Link>
              ))}
            </div>

          </div>
        </div>
      </header>

      {/* ── Mobile Overlay Menu ──────────────────────────────────────────────── */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col lg:hidden transition-all duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(20,16,12,0.97)" }}
      >
        {/* Top strip */}
        <div className="flex items-center justify-between h-[68px] px-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors p-1">
            <X size={24} />
          </button>
          <Link href="/" onClick={() => setOpen(false)}
            className="font-display text-[#C8B9A8] text-[13px] tracking-[8px] uppercase font-light">
            QOYA FURNITURE
          </Link>
          {/* spacer to balance layout */}
          <div className="w-8" />
        </div>

        {/* Large brand name */}
        <div className="px-6 pt-10 pb-6">
          <p className="font-display text-white/90 font-light leading-none"
            style={{ fontSize: "clamp(44px, 14vw, 72px)", letterSpacing: "6px" }}>
            QOYA
          </p>
        </div>

        {/* Nav links — left-aligned with active highlight */}
        <nav className="flex-1 overflow-y-auto">
          {NAV.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center px-6 py-4 text-[15px] tracking-[2px] uppercase transition-colors duration-200 ${
                  active
                    ? "bg-white text-[#1A1410] font-medium"
                    : "text-white/75 hover:text-white hover:bg-white/5"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom row */}
        <div className="flex items-center justify-between px-6 py-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="flex gap-6 text-[8px] tracking-[3px] uppercase text-white/25">
            <a href="#" className="hover:text-white/50 transition-colors">Instagram</a>
            <a href="#" className="hover:text-white/50 transition-colors">Facebook</a>
            <a href="#" className="hover:text-white/50 transition-colors">WhatsApp</a>
          </div>
          <Link href="/contact" onClick={() => setOpen(false)}
            className="text-[8px] tracking-[3px] uppercase border border-[#B8925A]/60 text-[#B8925A] px-5 py-2.5 hover:bg-[#B8925A] hover:text-white transition-all">
            Inquiry
          </Link>
        </div>
      </div>
    </>
  );
}
