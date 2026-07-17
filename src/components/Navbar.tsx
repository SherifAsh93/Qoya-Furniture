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

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      {/* ── Top Bar ─────────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0F0D0C]">
        <div className="px-5 sm:px-8">
          <div className="flex items-center justify-between h-[62px] sm:h-[70px]">

            {/* HAMBURGER — left */}
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="text-white/70 hover:text-white transition-colors p-1 z-10 lg:hidden"
            >
              <Menu size={24} />
            </button>

            {/* DESKTOP LEFT NAV */}
            <nav className="hidden lg:flex items-center gap-10">
              {NAV.slice(0, 2).map((l) => (
                <Link key={l.href} href={l.href}
                  className="text-[9px] tracking-[3px] uppercase text-white/60 hover:text-white transition-colors duration-300">
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* LOGO — right on mobile, center on desktop */}
            <Link href="/" className="lg:absolute lg:left-1/2 lg:-translate-x-1/2">
              <div className="bg-[#F5EDE4] px-4 py-1.5 flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="QOYA Furniture"
                  width={130}
                  height={52}
                  className="h-[44px] sm:h-[52px] w-auto object-contain block"
                  priority
                />
              </div>
            </Link>

            {/* DESKTOP RIGHT NAV */}
            <div className="hidden lg:flex items-center gap-10">
              {NAV.slice(2).map((l) => (
                <Link key={l.href} href={l.href}
                  className="text-[9px] tracking-[3px] uppercase text-white/60 hover:text-white transition-colors duration-300">
                  {l.label}
                </Link>
              ))}
            </div>

          </div>
        </div>
      </header>

      {/* ── Mobile Overlay ───────────────────────────────────────────────────── */}
      {/* semi-transparent so hero shows behind — exactly like bar.jpeg */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col lg:hidden transition-opacity duration-400 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(10, 8, 6, 0.92)" }}
      >

        {/* Top strip: X left · brand right — solid bg to hide header behind */}
        <div className="flex items-center justify-between h-[62px] sm:h-[70px] px-5 bg-[#0A0806]"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors p-1">
            <X size={24} />
          </button>
          <span className="font-display text-[#C8B9A8]/70 text-[11px] tracking-[8px] uppercase font-light pr-1">
            QOYA FURNITURE
          </span>
        </div>

        {/* Large brand name */}
        <div className="px-6 pt-8 pb-2">
          <p className="font-display text-white font-light"
            style={{ fontSize: "clamp(52px, 16vw, 80px)", letterSpacing: "4px", lineHeight: 1 }}>
            QOYA
          </p>
        </div>

        {/* Nav links — left aligned, active = white full-width bar */}
        <nav className="flex-1 flex flex-col justify-start mt-2">
          {NAV.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center px-6 py-[14px] text-[14px] sm:text-[15px] tracking-[2px] uppercase font-light border-b transition-colors duration-200 ${
                  active
                    ? "bg-white text-[#0F0D0C] font-medium border-white"
                    : "text-white/75 hover:text-white border-white/6 hover:bg-white/5"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom: socials + CTA */}
        <div className="flex items-center justify-between px-6 py-5"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex gap-5 text-[8px] tracking-[3px] uppercase text-white/25">
            <a href="#" className="hover:text-white/50 transition-colors">Instagram</a>
            <a href="#" className="hover:text-white/50 transition-colors">Facebook</a>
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
