import type { Metadata } from "next";
import { I } from "@/lib/images";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse QOYA's full furniture photography gallery — 80+ professional images across all collections.",
};

export default function GalleryPage() {
  return (
    <div className="bg-[#FAF8F3]">

      {/* ── PAGE HEADER ─────────────────────────────────────────────────────── */}
      <section className="relative h-[45vh] min-h-[320px] sm:min-h-[380px] flex items-end overflow-hidden">
        <img
          src={I.m21}
          alt="QOYA Gallery"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1210]/80 via-[#1A1210]/30 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 md:px-16 pb-10 sm:pb-14">
          <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-2 sm:mb-3">Photography</p>
          <h1 className="font-display font-light text-white" style={{ fontSize: "clamp(36px, 8vw, 80px)" }}>
            Gallery
          </h1>
        </div>
      </section>

      {/* ── GALLERY ─────────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-10 md:px-16 py-12 sm:py-20">
        <div className="mb-6 sm:mb-8 reveal">
          <p className="text-[12px] sm:text-[13px] text-[#7A6A59]">
            A curated selection from our 2025 collections. Tap any image to view full screen.
          </p>
        </div>
        <GalleryGrid />
      </section>

    </div>
  );
}
