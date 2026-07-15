import type { Metadata } from "next";
import Link from "next/link";
import { img, LIVING_IDS, BEDROOM_IDS, DINING_IDS, ACCENT_IDS } from "@/lib/images";
import { COLLECTIONS } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore QOYA's neo-classical furniture collections — living room, bedroom, dining, and accent pieces.",
};

type Collection = {
  slug: string;
  label: string;
  desc: string;
  ids: string[];
  hero: string;
};

const CATS: Collection[] = [
  { ...COLLECTIONS[0], slug: "living",  ids: LIVING_IDS,  hero: LIVING_IDS[0] },
  { ...COLLECTIONS[1], slug: "bedroom", ids: BEDROOM_IDS, hero: BEDROOM_IDS[0] },
  { ...COLLECTIONS[2], slug: "dining",  ids: DINING_IDS,  hero: DINING_IDS[0] },
  { ...COLLECTIONS[3], slug: "accent",  ids: ACCENT_IDS,  hero: ACCENT_IDS[0] },
];

export default function CollectionsPage() {
  return (
    <div className="bg-[#FAF8F3]">

      {/* ── PAGE HEADER ─────────────────────────────────────────────────────── */}
      <section className="relative h-[50vh] min-h-[380px] flex items-end overflow-hidden">
        <img
          src={img(LIVING_IDS[1], "w1920")}
          alt="QOYA Collections"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1510]/80 via-[#1C1510]/30 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 md:px-16 pb-14">
          <p className="text-[9px] tracking-[5px] uppercase text-[#B8935A] mb-3">Explore</p>
          <h1 className="font-display font-light text-white text-5xl sm:text-6xl md:text-7xl">Our Collections</h1>
        </div>
      </section>

      {/* ── COLLECTIONS ─────────────────────────────────────────────────────── */}
      {CATS.map((cat, ci) => (
        <section
          key={cat.slug}
          id={cat.slug}
          className={`py-16 sm:py-24 ${ci % 2 === 1 ? "bg-[#EDE8DF]" : "bg-[#FAF8F3]"}`}
        >
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16">

            {/* Section header */}
            <div className="mb-10 reveal">
              <p className="text-[9px] tracking-[4px] uppercase text-[#B8935A] mb-2">
                {ci === 0 ? "Living Spaces" : ci === 1 ? "Private Retreats" : ci === 2 ? "Dining Excellence" : "Finishing Touches"}
              </p>
              <h2 className="font-display font-light text-[#1C1510] text-4xl sm:text-5xl mb-3">{cat.label}</h2>
              <p className="text-[13px] text-[#7A6A59] max-w-lg">{cat.desc}</p>
            </div>

            {/* Featured image + grid */}
            <div className="grid lg:grid-cols-[60%_40%] gap-4 mb-4">
              <div className={`reveal img-zoom ${ci % 2 === 0 ? "" : "lg:order-2"} aspect-[4/3]`}>
                <img
                  src={img(cat.hero, "w1600")}
                  alt={cat.label}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={`reveal reveal-delay-1 grid grid-cols-2 gap-4 ${ci % 2 === 0 ? "" : "lg:order-1"}`}>
                {cat.ids.slice(1, 5).map((id, i) => (
                  <div key={id} className={`img-zoom reveal reveal-delay-${i + 2}`}>
                    <img src={img(id, "w800")} alt={cat.label} loading="lazy" className="w-full aspect-[1/1] object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Extra row */}
            <div className="grid grid-cols-3 gap-4">
              {cat.ids.slice(5, 8).map((id, i) => (
                <div key={id} className={`img-zoom reveal reveal-delay-${i + 1}`}>
                  <img src={img(id, "w800")} alt={cat.label} loading="lazy" className="w-full aspect-[3/4] object-cover" />
                </div>
              ))}
            </div>

          </div>
        </section>
      ))}

      {/* ── CTA ─────────────────────────────────────────────────────────────── */}
      <section className="bg-[#1C1510] py-16 sm:py-20 px-6 text-center reveal">
        <p className="text-[9px] tracking-[5px] uppercase text-[#B8935A] mb-4">Interested?</p>
        <h2 className="font-display font-light text-white text-4xl sm:text-5xl mb-6">
          Request a Personalised Quote
        </h2>
        <p className="text-[12px] text-white/50 mb-8 max-w-md mx-auto">
          Our team is ready to help you select and customise the perfect pieces for your home.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 bg-[#B8935A] text-white text-[9px] tracking-[3px] uppercase px-10 py-4 hover:bg-white hover:text-[#1C1510] transition-all duration-300"
        >
          Get in Touch <ArrowRight size={12} />
        </Link>
      </section>

    </div>
  );
}
