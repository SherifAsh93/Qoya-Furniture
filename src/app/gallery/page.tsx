import type { Metadata } from "next";
import { img, MAR25 } from "@/lib/images";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse QOYA's full furniture photography gallery — 80+ professional images across all collections.",
};

export default function GalleryPage() {
  return (
    <div className="bg-[#FAF8F3]">

      {/* ── PAGE HEADER ─────────────────────────────────────────────────────── */}
      <section className="relative h-[45vh] min-h-[360px] flex items-end overflow-hidden">
        <img
          src={img(MAR25[20], "w1920")}
          alt="QOYA Gallery"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1510]/80 via-[#1C1510]/30 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 md:px-16 pb-14">
          <p className="text-[9px] tracking-[5px] uppercase text-[#B8935A] mb-3">Photography</p>
          <h1 className="font-display font-light text-white text-5xl sm:text-6xl md:text-7xl">Gallery</h1>
        </div>
      </section>

      {/* ── GALLERY ─────────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 py-16 sm:py-20">
        <div className="mb-8 reveal">
          <p className="text-[13px] text-[#7A6A59]">
            A curated selection from our 2025 collections. Click any image to view full screen.
          </p>
        </div>
        <GalleryGrid />
      </section>

    </div>
  );
}
