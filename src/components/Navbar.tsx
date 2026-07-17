"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Collections", href: "/collections" },
  { label: "Gallery",     href: "/gallery" },
  { label: "About Us",    href: "/about" },
  { label: "Visit Us",    href: "/stores" },
  { label: "Contact Us",  href: "/contact" },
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
        <div className="px-4 sm:px-8">
          <div className="flex items-center justify-between h-[72px] sm:h-[80px]">

            {/* HAMBURGER left */}
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="text-white/70 hover:text-white transition-colors p-1 lg:hidden"
            >
              <Menu size={26} />
            </button>

            {/* DESKTOP left nav */}
            <nav className="hidden lg:flex items-center gap-10">
              {NAV.slice(0, 2).map((l) => (
                <Link key={l.href} href={l.href}
                  className="text-[10px] tracking-[3px] uppercase text-white/55 hover:text-white transition-colors duration-300">
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* LOGO — right on mobile · centered on desktop */}
            <Link href="/" className="lg:absolute lg:left-1/2 lg:-translate-x-1/2">
              <div style={{ background: "#F2E8DC", padding: "8px 22px" }}>
                <Image
                  src="/logo.png"
                  alt="QOYA Furniture"
                  width={150}
                  height={60}
                  className="h-[54px] sm:h-[64px] w-auto object-contain block"
                  priority
                />
              </div>
            </Link>

            {/* DESKTOP right nav */}
            <div className="hidden lg:flex items-center gap-10">
              {NAV.slice(2).map((l) => (
                <Link key={l.href} href={l.href}
                  className="text-[10px] tracking-[3px] uppercase text-white/55 hover:text-white transition-colors duration-300">
                  {l.label}
                </Link>
              ))}
            </div>

          </div>
        </div>
      </header>

      {/* ── Mobile Overlay — semi-transparent so hero bleeds through ────────── */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col lg:hidden transition-opacity duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(8, 6, 4, 0.93)" }}
      >
        {/* Top strip — solid so header logo is hidden behind */}
        <div
          className="flex items-center justify-between px-5 bg-[#0A0806]"
          style={{ height: "72px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors p-1">
            <X size={26} />
          </button>
          <span className="font-display text-white/40 font-light tracking-[10px] uppercase text-[11px]">
            QOYA FURNITURE
          </span>
        </div>

        {/* Big brand name — like ALY ARAFA in bar.jpeg */}
        <div className="px-6 pt-10 pb-4">
          <p className="font-display text-white font-light tracking-[3px]"
            style={{ fontSize: "clamp(56px, 18vw, 88px)", lineHeight: 1 }}>
            QOYA
          </p>
        </div>

        {/* Nav links — Title Case, serif font, larger, like bar.jpeg */}
        <nav className="flex-1 flex flex-col">
          {NAV.map((l) => {
            const active = pathname === l.href || (l.href === "/about" && pathname === "/about");
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center px-6 font-display font-light transition-colors duration-200 ${
                  active
                    ? "bg-white text-[#0F0D0C]"
                    : "text-white/80 hover:text-white hover:bg-white/5"
                }`}
                style={{
                  fontSize: "clamp(17px, 4.5vw, 22px)",
                  paddingTop: "15px",
                  paddingBottom: "15px",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="flex gap-6 text-[8px] tracking-[3px] uppercase text-white/25">
            <a href="#" className="hover:text-white/50 transition-colors">Instagram</a>
            <a href="#" className="hover:text-white/50 transition-colors">Facebook</a>
          </div>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="text-[8px] tracking-[3px] uppercase border border-[#B8925A]/60 text-[#B8925A] px-5 py-2.5 hover:bg-[#B8925A] hover:text-white transition-all"
          >
            Inquiry
          </Link>
        </div>
      </div>
    </>
  );
}
