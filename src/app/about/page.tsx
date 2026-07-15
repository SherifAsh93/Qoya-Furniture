import type { Metadata } from "next";
import Link from "next/link";
import { I } from "@/lib/images";
import { ABOUT_POINTS } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "The story behind QOYA — neo-classical furniture crafted with passion in Cairo.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F3]">

      {/* ── PAGE HEADER ─────────────────────────────────────────────────────── */}
      <section className="relative h-[50vh] min-h-[380px] sm:min-h-[440px] flex items-end overflow-hidden">
        <img
          src={I.m4}
          alt="QOYA living room"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1210]/80 via-[#1A1210]/30 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 md:px-16 pb-10 sm:pb-14">
          <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-2 sm:mb-3">Who We Are</p>
          <h1 className="font-display font-light text-white" style={{ fontSize: "clamp(36px, 8vw, 80px)" }}>
            About QOYA
          </h1>
        </div>
      </section>

      {/* ── INTRO ───────────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="reveal">
            <p className="text-[8px] sm:text-[9px] tracking-[4px] uppercase text-[#B8925A] mb-4">Our Philosophy</p>
            <h2 className="font-display font-light text-[#1A1210] leading-tight mb-5"
              style={{ fontSize: "clamp(28px, 5vw, 52px)" }}>
              Classical Traditions,<br />Modern Sensibility
            </h2>
            <div className="w-8 h-px bg-[#B8925A] mb-6" />
            <p className="text-[12px] sm:text-[13px] text-[#7A6A59] leading-relaxed mb-3">
              QOYA was founded on the belief that a home should be more than a space — it should be an expression of who you are. Drawing from the rich heritage of neo-classical European design, we create furniture that carries the weight of tradition while embracing the demands of contemporary living.
            </p>
            <p className="text-[12px] sm:text-[13px] text-[#7A6A59] leading-relaxed mb-3">
              Every collection is born in our Cairo showrooms, where our design team works closely with skilled artisans to perfect each carved detail, each curve of upholstery, each stroke of finish.
            </p>
            <p className="text-[12px] sm:text-[13px] text-[#7A6A59] leading-relaxed">
              With two flagship showrooms in Cairo and a growing reputation for quality, QOYA has become the furniture house of choice for those who refuse to compromise on beauty.
            </p>
          </div>
          <div className="reveal reveal-d2 grid grid-cols-2 gap-3">
            <img src={I.s2} alt="Bedroom collection" loading="lazy"
              className="w-full aspect-[3/4] object-cover" />
            <img src={I.m2} alt="Dining collection" loading="lazy"
              className="w-full aspect-[3/4] object-cover mt-6 sm:mt-8" />
          </div>
        </div>
      </section>

      {/* ── THREE PILLARS ───────────────────────────────────────────────────── */}
      <section className="bg-[#EDEBE4] py-12 sm:py-20 px-5 sm:px-10 md:px-16">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-10 sm:mb-12 reveal">
            <p className="text-[8px] sm:text-[9px] tracking-[4px] uppercase text-[#B8925A] mb-2">What We Stand For</p>
            <h2 className="font-display font-light text-[#1A1210] text-3xl sm:text-4xl">Our Commitments</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
            {ABOUT_POINTS.map((p, i) => (
              <div key={p.title} className={`reveal reveal-d${i + 1}`}>
                <div className="w-8 h-px bg-[#B8925A] mb-5" />
                <h3 className="font-display text-[#1A1210] text-xl sm:text-2xl font-light mb-3">{p.title}</h3>
                <p className="text-[11px] sm:text-[12px] text-[#7A6A59] leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMAGE ROW ───────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 py-12 sm:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[I.m5, I.m11, I.s7].map((src, i) => (
            <div key={src} className={`reveal reveal-d${i + 1} img-zoom aspect-[2/3] ${i === 2 ? "hidden sm:block" : ""}`}>
              <img src={src} alt="QOYA collection" loading="lazy" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────────── */}
      <section className="bg-[#1A1210] py-14 sm:py-20 px-6 text-center reveal">
        <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-4">Experience It</p>
        <h2 className="font-display font-light text-white text-3xl sm:text-4xl md:text-5xl mb-5">
          Visit a QOYA Showroom
        </h2>
        <p className="text-[11px] sm:text-[12px] text-white/50 mb-8 max-w-sm mx-auto">
          Words and photographs can only go so far — come and experience our collections in person.
        </p>
        <Link
          href="/stores"
          className="inline-flex items-center gap-3 border border-white/30 text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-8 py-3.5 sm:py-4 hover:bg-white hover:text-[#1A1210] transition-all duration-300"
        >
          Find a Showroom <ArrowRight size={11} />
        </Link>
      </section>

    </div>
  );
}
