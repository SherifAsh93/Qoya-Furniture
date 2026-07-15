import Link from "next/link";
import { img, HERO_ID, HERO_ID_2, HERO_ID_3, LIVING_IDS, DINING_IDS, BEDROOM_IDS } from "@/lib/images";
import { SITE, STORES, COLLECTIONS } from "@/lib/data";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="bg-[#FAF8F3]">

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center">
        <img
          src={img(HERO_ID, "w1920")}
          alt="QOYA Furniture showroom"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        {/* gradient: stronger at bottom, lighter at top */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20" />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="text-[9px] tracking-[6px] uppercase text-white/60 mb-5">Cairo, Egypt</p>
          <h1 className="font-display font-light text-white text-[64px] sm:text-[88px] md:text-[110px] leading-none tracking-[10px] uppercase mb-5">
            QOYA
          </h1>
          <div className="w-12 h-px bg-[#B8935A] mx-auto mb-5" />
          <p className="font-display italic text-white/80 text-xl sm:text-2xl mb-8">
            {SITE.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/collections"
              className="inline-flex items-center gap-3 bg-white text-[#1C1510] text-[9px] tracking-[3px] uppercase px-8 py-4 hover:bg-[#B8935A] hover:text-white transition-all duration-300"
            >
              Explore Collections <ArrowRight size={12} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-white text-white text-[9px] tracking-[3px] uppercase px-8 py-4 hover:bg-white hover:text-[#1C1510] transition-all duration-300"
            >
              Request a Quote
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-8 bg-white/30" />
          <p className="text-[8px] tracking-[4px] uppercase text-white/40">Scroll</p>
        </div>
      </section>

      {/* ── BRAND STRIP ─────────────────────────────────────────────────────── */}
      <section className="bg-[#EDE8DF] py-10 px-6 text-center reveal">
        <p className="text-[9px] tracking-[5px] uppercase text-[#7A6A59] mb-3">The Art of Living</p>
        <p className="font-display font-light text-[#1C1510] text-2xl sm:text-3xl max-w-2xl mx-auto">
          {SITE.subline}
        </p>
      </section>

      {/* ── COLLECTIONS GRID ────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 md:px-16 max-w-[1440px] mx-auto">
        <div className="text-center mb-10 reveal">
          <p className="text-[9px] tracking-[4px] uppercase text-[#B8935A] mb-2">Our Collections</p>
          <h2 className="font-display font-light text-[#1C1510] text-3xl sm:text-4xl">Discover Each Room</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: "Living Room",  id: LIVING_IDS[0],  href: "/collections#living",  col: COLLECTIONS[0] },
            { label: "Bedroom",      id: BEDROOM_IDS[0], href: "/collections#bedroom", col: COLLECTIONS[1] },
            { label: "Dining Room",  id: DINING_IDS[0],  href: "/collections#dining",  col: COLLECTIONS[2] },
          ].map((c, i) => (
            <Link
              key={c.label}
              href={c.href}
              className={`reveal reveal-delay-${i + 1} relative group block overflow-hidden ${i === 0 ? "sm:row-span-2 aspect-[3/4] sm:aspect-auto sm:min-h-[520px]" : "aspect-[4/3]"}`}
            >
              <img
                src={img(c.id, "w1200")}
                alt={c.label}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-[8px] tracking-[3px] uppercase text-white/60 mb-1">{c.col.desc.split(" ").slice(0, 4).join(" ")}…</p>
                <h3 className="font-display text-white text-2xl font-light">{c.label}</h3>
                <div className="flex items-center gap-2 mt-2 text-white/70 text-[9px] tracking-[2px] uppercase">
                  <span>Explore</span>
                  <ArrowRight size={10} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8 reveal">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-[9px] tracking-[3px] uppercase text-[#1C1510] hover:text-[#B8935A] transition-colors border-b border-[#1C1510]/20 pb-1 hover:border-[#B8935A]"
          >
            View All Collections <ArrowRight size={10} />
          </Link>
        </div>
      </section>

      {/* ── SHOWROOM CTA BANNER ──────────────────────────────────────────────── */}
      <section className="relative h-[420px] sm:h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src={img(HERO_ID_2, "w1920")}
          alt="QOYA Showroom"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1C1510]/65" />
        <div className="relative z-10 text-center px-6 max-w-xl mx-auto reveal">
          <p className="text-[8px] tracking-[5px] uppercase text-[#B8935A] mb-4">Experience In Person</p>
          <h2 className="font-display font-light text-white text-4xl sm:text-5xl mb-4">
            Visit Our Showrooms
          </h2>
          <div className="w-10 h-px bg-[#B8935A] mx-auto mb-5" />
          <p className="text-[12px] text-white/60 leading-relaxed mb-8">
            Two flagship showrooms in Cairo, designed to inspire. See, touch, and experience our collections in their full splendour.
          </p>
          <Link
            href="/stores"
            className="inline-flex items-center gap-3 border border-white text-white text-[9px] tracking-[3px] uppercase px-8 py-4 hover:bg-white hover:text-[#1C1510] transition-all duration-300"
          >
            Find a Showroom <ArrowRight size={12} />
          </Link>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ─────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 md:px-16 max-w-[1440px] mx-auto">
        <div className="flex items-end justify-between mb-8 reveal">
          <div>
            <p className="text-[9px] tracking-[4px] uppercase text-[#B8935A] mb-2">Photography</p>
            <h2 className="font-display font-light text-[#1C1510] text-3xl sm:text-4xl">Our Gallery</h2>
          </div>
          <Link
            href="/gallery"
            className="hidden sm:inline-flex items-center gap-2 text-[9px] tracking-[3px] uppercase text-[#7A6A59] hover:text-[#B8935A] transition-colors"
          >
            View All <ArrowRight size={10} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {[...LIVING_IDS.slice(0, 3), ...DINING_IDS.slice(0, 3)].map((id, i) => (
            <Link
              key={id}
              href="/gallery"
              className={`reveal reveal-delay-${(i % 4) + 1} img-zoom aspect-[3/4] block`}
            >
              <img
                src={img(id, "w600")}
                alt="QOYA furniture"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </Link>
          ))}
        </div>

        <div className="text-center mt-6 sm:hidden reveal">
          <Link href="/gallery" className="text-[9px] tracking-[3px] uppercase text-[#7A6A59] hover:text-[#B8935A] transition-colors">
            View Full Gallery →
          </Link>
        </div>
      </section>

      {/* ── ABOUT STRIP ─────────────────────────────────────────────────────── */}
      <section className="bg-[#EDE8DF]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[480px]">
            <img
              src={img(HERO_ID_3, "w1200")}
              alt="QOYA craftsmanship"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-8 sm:px-12 md:px-16 py-14 sm:py-20 reveal">
            <p className="text-[9px] tracking-[4px] uppercase text-[#B8935A] mb-4">Our Story</p>
            <h2 className="font-display font-light text-[#1C1510] text-3xl sm:text-4xl leading-tight mb-4">
              Where Artistry<br />Meets Living
            </h2>
            <div className="w-8 h-px bg-[#B8935A] mb-6" />
            <p className="text-[12px] text-[#7A6A59] leading-relaxed mb-3">
              QOYA was born from a deep appreciation of classical European furniture traditions, reimagined for the modern Egyptian home. Every piece carries the weight of skilled hands, premium materials, and a vision for timeless living.
            </p>
            <p className="text-[12px] text-[#7A6A59] leading-relaxed mb-8">
              From hand-carved frames to hand-selected upholstery fabrics, our craftsmanship is the soul of every collection.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[9px] tracking-[3px] uppercase text-[#1C1510] hover:text-[#B8935A] transition-colors border-b border-[#1C1510]/20 pb-1 hover:border-[#B8935A] w-fit"
            >
              Our Story <ArrowRight size={10} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TWO STORES ───────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 md:px-16 max-w-[1440px] mx-auto">
        <div className="text-center mb-10 reveal">
          <p className="text-[9px] tracking-[4px] uppercase text-[#B8935A] mb-2">Two Locations</p>
          <h2 className="font-display font-light text-[#1C1510] text-3xl sm:text-4xl">Find Us in Cairo</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {STORES.map((s, i) => (
            <div key={s.id} className={`reveal reveal-delay-${i + 1} bg-[#EDE8DF] p-8`}>
              <div className="flex items-start gap-3 mb-4">
                <MapPin size={16} className="text-[#B8935A] mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-display text-xl text-[#1C1510] mb-1">{s.name}</h3>
                  <p className="text-[11px] text-[#7A6A59]">{s.area}</p>
                </div>
              </div>
              <div className="border-t border-[#1C1510]/10 pt-4 mb-4">
                {s.hours.map((h) => (
                  <div key={h.days} className="flex justify-between text-[11px] text-[#7A6A59] py-1">
                    <span>{h.days}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <a href={`tel:${s.phone}`} className="flex items-center gap-1.5 text-[10px] text-[#1C1510] hover:text-[#B8935A] transition-colors">
                  <Phone size={11} /> {s.phone}
                </a>
                <a href={s.mapsLink} target="_blank" rel="noopener noreferrer"
                  className="ml-auto text-[9px] tracking-[2px] uppercase text-[#B8935A] hover:text-[#1C1510] transition-colors flex items-center gap-1">
                  Directions <ArrowRight size={9} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────────── */}
      <section className="bg-[#1C1510] py-20 px-6 text-center reveal">
        <p className="text-[9px] tracking-[5px] uppercase text-[#B8935A] mb-4">Begin Your Journey</p>
        <h2 className="font-display font-light text-white text-4xl sm:text-5xl mb-4">
          Let's Create Your Perfect Home
        </h2>
        <div className="w-10 h-px bg-[#B8935A] mx-auto mb-6" />
        <p className="text-[12px] text-white/50 mb-10 max-w-md mx-auto">
          Contact our team for a personalised consultation, or visit one of our showrooms to experience QOYA in person.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 bg-[#B8935A] text-white text-[9px] tracking-[3px] uppercase px-10 py-4 hover:bg-white hover:text-[#1C1510] transition-all duration-300"
          >
            Send an Inquiry <ArrowRight size={12} />
          </Link>
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border border-white/30 text-white text-[9px] tracking-[3px] uppercase px-10 py-4 hover:border-white transition-all duration-300"
          >
            WhatsApp Us
          </a>
        </div>
      </section>

    </div>
  );
}
