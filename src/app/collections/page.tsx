import type { Metadata } from "next";
import Link from "next/link";
import {
  LIVING_IMAGES, BEDROOM_IMAGES, DINING_IMAGES, ACCENT_IMAGES,
} from "@/lib/images";
import { COLLECTIONS } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore QOYA's neo-classical furniture collections — living room, bedroom, dining, and accent pieces.",
};

const SUBTITLE = ["Living Spaces", "Private Retreats", "Dining Excellence", "Finishing Touches"];

const CATS = [
  { ...COLLECTIONS[0], slug: "living",  images: LIVING_IMAGES,  sub: SUBTITLE[0] },
  { ...COLLECTIONS[1], slug: "bedroom", images: BEDROOM_IMAGES, sub: SUBTITLE[1] },
  { ...COLLECTIONS[2], slug: "dining",  images: DINING_IMAGES,  sub: SUBTITLE[2] },
  { ...COLLECTIONS[3], slug: "accent",  images: ACCENT_IMAGES,  sub: SUBTITLE[3] },
];

export default function CollectionsPage() {
  return (
    <div className="bg-[#FAF8F3]">

      {/* ── PAGE HEADER — fullscreen ─────────────────────────────────────────── */}
      <section className="relative h-screen flex items-end overflow-hidden">
        <img src={LIVING_IMAGES[1]} alt="QOYA Collections" loading="eager" fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1210]/80 via-[#1A1210]/20 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 md:px-16 pb-12 sm:pb-16">
          <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-3">Explore</p>
          <h1 className="font-display font-light text-white" style={{ fontSize: "clamp(40px, 8vw, 96px)" }}>
            Our Collections
          </h1>
        </div>
      </section>

      {/* ── EACH COLLECTION — fullscreen hero + image grid ──────────────────── */}
      {CATS.map((cat, ci) => (
        <div key={cat.slug} id={cat.slug}>

          {/* Fullscreen collection cover */}
          <section className="relative h-screen overflow-hidden">
            <img src={cat.images[0]} alt={cat.label} loading="lazy"
              className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex flex-col justify-end px-6 sm:px-14 pb-12 sm:pb-16">
              <p className="text-[7px] sm:text-[8px] tracking-[5px] uppercase text-white/40 mb-3">{cat.sub}</p>
              <h2 className="font-display font-light text-white leading-none"
                style={{ fontSize: "clamp(40px, 7vw, 96px)" }}>
                {cat.label}
              </h2>
              <p className="text-[12px] sm:text-[13px] text-white/50 mt-3 max-w-md">{cat.desc}</p>
            </div>
            <p className="absolute top-8 right-8 sm:right-14 text-[9px] tracking-[4px] text-white/20">0{ci + 1}</p>
          </section>

          {/* Image grid */}
          <section className={`py-10 sm:py-16 px-4 sm:px-10 md:px-14 ${ci % 2 === 1 ? "bg-[#EDEBE4]" : "bg-[#FAF8F3]"}`}>
            <div className="max-w-[1440px] mx-auto">
              {/* Main featured + 4 square */}
              <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-2 sm:gap-3 mb-2 sm:mb-3">
                <div className={`img-zoom reveal ${ci % 2 === 0 ? "" : "lg:order-2"} aspect-[4/3]`}>
                  <img src={cat.images[1]} alt={cat.label} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className={`grid grid-cols-2 gap-2 sm:gap-3 ${ci % 2 === 0 ? "" : "lg:order-1"}`}>
                  {cat.images.slice(2, 6).map((src, i) => (
                    <div key={src} className={`img-zoom reveal reveal-d${i + 1}`}>
                      <img src={src} alt={cat.label} loading="lazy" className="w-full aspect-square object-cover" />
                    </div>
                  ))}
                </div>
              </div>
              {/* Bottom row - hidden on mobile */}
              <div className="hidden sm:grid grid-cols-3 gap-3">
                {cat.images.slice(6, 9).map((src, i) => (
                  <div key={src} className={`img-zoom reveal reveal-d${i + 1}`}>
                    <img src={src} alt={cat.label} loading="lazy" className="w-full aspect-[3/4] object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      ))}

      {/* ── CTA ─────────────────────────────────────────────────────────────── */}
      <section className="bg-[#1A1210] py-16 sm:py-24 px-6 text-center reveal">
        <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-4">Interested?</p>
        <h2 className="font-display font-light text-white mb-5"
          style={{ fontSize: "clamp(28px, 4vw, 52px)" }}>
          Request a Personalised Quote
        </h2>
        <p className="text-[11px] sm:text-[12px] text-white/40 mb-8 max-w-sm mx-auto">
          Our team is ready to help you select and customise the perfect pieces for your home.
        </p>
        <Link href="/contact"
          className="inline-flex items-center gap-3 bg-[#B8925A] text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-10 py-4 hover:bg-white hover:text-[#1A1210] transition-all duration-300">
          Get in Touch <ArrowRight size={11} />
        </Link>
      </section>

    </div>
  );
}
