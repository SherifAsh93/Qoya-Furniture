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

type Collection = {
  slug:   string;
  label:  string;
  desc:   string;
  images: string[];
};

const CATS: Collection[] = [
  { ...COLLECTIONS[0], slug: "living",  images: LIVING_IMAGES  },
  { ...COLLECTIONS[1], slug: "bedroom", images: BEDROOM_IMAGES },
  { ...COLLECTIONS[2], slug: "dining",  images: DINING_IMAGES  },
  { ...COLLECTIONS[3], slug: "accent",  images: ACCENT_IMAGES  },
];

const SUBTITLE = [
  "Living Spaces",
  "Private Retreats",
  "Dining Excellence",
  "Finishing Touches",
];

export default function CollectionsPage() {
  return (
    <div className="bg-[#FAF8F3]">

      {/* ── PAGE HEADER ─────────────────────────────────────────────────────── */}
      <section className="relative h-[50vh] min-h-[360px] sm:min-h-[420px] flex items-end overflow-hidden">
        <img
          src={LIVING_IMAGES[1]}
          alt="QOYA Collections"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1210]/80 via-[#1A1210]/30 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 md:px-16 pb-10 sm:pb-14">
          <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-2 sm:mb-3">Explore</p>
          <h1 className="font-display font-light text-white" style={{ fontSize: "clamp(36px, 8vw, 80px)" }}>
            Our Collections
          </h1>
        </div>
      </section>

      {/* ── COLLECTIONS ─────────────────────────────────────────────────────── */}
      {CATS.map((cat, ci) => (
        <section
          key={cat.slug}
          id={cat.slug}
          className={`py-12 sm:py-20 ${ci % 2 === 1 ? "bg-[#EDEBE4]" : "bg-[#FAF8F3]"}`}
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16">

            {/* Section header */}
            <div className="mb-8 sm:mb-10 reveal">
              <p className="text-[8px] sm:text-[9px] tracking-[4px] uppercase text-[#B8925A] mb-2">
                {SUBTITLE[ci]}
              </p>
              <h2 className="font-display font-light text-[#1A1210] text-3xl sm:text-4xl md:text-5xl mb-3">
                {cat.label}
              </h2>
              <p className="text-[12px] sm:text-[13px] text-[#7A6A59] max-w-lg">{cat.desc}</p>
            </div>

            {/* Featured image + grid */}
            <div className={`grid grid-cols-1 lg:grid-cols-[60%_40%] gap-3 mb-3`}>
              <div className={`reveal img-zoom ${ci % 2 === 0 ? "" : "lg:order-2"} aspect-[4/3]`}>
                <img
                  src={cat.images[0]}
                  alt={cat.label}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={`reveal reveal-d1 grid grid-cols-2 gap-3 ${ci % 2 === 0 ? "" : "lg:order-1"}`}>
                {cat.images.slice(1, 5).map((src, i) => (
                  <div key={src} className={`img-zoom reveal reveal-d${i + 2}`}>
                    <img src={src} alt={cat.label} loading="lazy" className="w-full aspect-square object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Extra row — hide on mobile, show sm+ */}
            <div className="hidden sm:grid grid-cols-3 gap-3">
              {cat.images.slice(5, 8).map((src, i) => (
                <div key={src} className={`img-zoom reveal reveal-d${i + 1}`}>
                  <img src={src} alt={cat.label} loading="lazy" className="w-full aspect-[3/4] object-cover" />
                </div>
              ))}
            </div>

          </div>
        </section>
      ))}

      {/* ── CTA ─────────────────────────────────────────────────────────────── */}
      <section className="bg-[#1A1210] py-14 sm:py-20 px-6 text-center reveal">
        <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-4">Interested?</p>
        <h2 className="font-display font-light text-white text-3xl sm:text-4xl md:text-5xl mb-5">
          Request a Personalised Quote
        </h2>
        <p className="text-[11px] sm:text-[12px] text-white/50 mb-8 max-w-md mx-auto">
          Our team is ready to help you select and customise the perfect pieces for your home.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 bg-[#B8925A] text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-10 py-3.5 sm:py-4 hover:bg-white hover:text-[#1A1210] transition-all duration-300"
        >
          Get in Touch <ArrowRight size={11} />
        </Link>
      </section>

    </div>
  );
}
