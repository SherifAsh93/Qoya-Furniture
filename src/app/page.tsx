import Link from "next/link";
import {
  HERO, HERO_2, HERO_3,
  LIVING_IMAGES, DINING_IMAGES, BEDROOM_IMAGES,
  I,
} from "@/lib/images";
import { SITE, STORES } from "@/lib/data";
import { ArrowRight, MapPin, Phone } from "lucide-react";

export default function HomePage() {
  return (
    <div className="bg-[#FAF8F3]">

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative w-full h-screen min-h-[580px] flex items-center justify-center overflow-hidden">
        <img
          src={HERO}
          alt="QOYA Furniture showroom"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />

        <div className="relative z-10 text-center px-6 w-full max-w-2xl mx-auto">
          <p className="text-[8px] sm:text-[9px] tracking-[5px] sm:tracking-[7px] uppercase text-white/50 mb-4 sm:mb-6">
            Cairo, Egypt
          </p>
          <h1 className="font-display font-light text-white tracking-[10px] sm:tracking-[14px] uppercase mb-5 sm:mb-6"
            style={{ fontSize: "clamp(52px, 12vw, 120px)", lineHeight: 1 }}>
            QOYA
          </h1>
          <div className="w-10 h-px bg-[#B8925A] mx-auto mb-5" />
          <p className="font-display italic text-white/75 mb-8 sm:mb-10"
            style={{ fontSize: "clamp(16px, 3vw, 24px)" }}>
            {SITE.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <Link
              href="/collections"
              className="inline-flex items-center gap-3 bg-white text-[#1A1210] text-[8px] sm:text-[9px] tracking-[3px] uppercase px-7 sm:px-8 py-3.5 sm:py-4 hover:bg-[#B8925A] hover:text-white transition-all duration-300 w-full sm:w-auto justify-center"
            >
              Explore Collections <ArrowRight size={11} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-white/60 text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-7 sm:px-8 py-3.5 sm:py-4 hover:bg-white hover:text-[#1A1210] transition-all duration-300 w-full sm:w-auto justify-center"
            >
              Request a Quote
            </Link>
          </div>
        </div>

        {/* scroll hint */}
        <div className="absolute bottom-7 sm:bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-7 bg-white/25" />
          <p className="text-[7px] tracking-[4px] uppercase text-white/35">Scroll</p>
        </div>
      </section>

      {/* ── BRAND TAGLINE STRIP ───────────────────────────────────────────── */}
      <section className="bg-[#EDEBE4] py-8 sm:py-10 px-6 text-center reveal">
        <p className="text-[8px] sm:text-[9px] tracking-[4px] sm:tracking-[5px] uppercase text-[#7A6A59] mb-2">
          The Art of Living
        </p>
        <p className="font-display font-light text-[#1A1210] text-xl sm:text-2xl md:text-3xl max-w-xl mx-auto leading-snug">
          {SITE.subline}
        </p>
      </section>

      {/* ── COLLECTIONS ───────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 md:py-28 px-4 sm:px-8 md:px-14 max-w-[1440px] mx-auto">
        <div className="text-center mb-8 sm:mb-12 reveal">
          <p className="text-[8px] tracking-[4px] uppercase text-[#B8925A] mb-2">Our Collections</p>
          <h2 className="font-display font-light text-[#1A1210] text-3xl sm:text-4xl md:text-5xl">
            Discover Each Room
          </h2>
        </div>

        {/* 3-card grid: on mobile single col, tablet 2+1, desktop 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {/* Living — tall card, spans 2 rows on sm+ */}
          <Link
            href="/collections#living"
            className="reveal img-zoom relative block overflow-hidden group aspect-[4/3] sm:aspect-auto sm:row-span-2 sm:min-h-[560px] lg:min-h-[640px]"
          >
            <img src={LIVING_IMAGES[0]} alt="Living Room" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 sm:p-7">
              <p className="text-[7px] sm:text-[8px] tracking-[3px] uppercase text-white/55 mb-1">Explore</p>
              <h3 className="font-display text-white text-2xl sm:text-3xl font-light">Living Room</h3>
              <div className="flex items-center gap-2 mt-2 text-white/60 text-[8px] tracking-[2px] uppercase">
                <span>View Collection</span><ArrowRight size={9} />
              </div>
            </div>
          </Link>

          {/* Bedroom */}
          <Link
            href="/collections#bedroom"
            className="reveal reveal-d1 img-zoom relative block overflow-hidden group aspect-[4/3]"
          >
            <img src={BEDROOM_IMAGES[0]} alt="Bedroom" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 sm:p-6">
              <h3 className="font-display text-white text-2xl sm:text-3xl font-light">Bedroom</h3>
              <div className="flex items-center gap-2 mt-1.5 text-white/60 text-[8px] tracking-[2px] uppercase">
                <span>View Collection</span><ArrowRight size={9} />
              </div>
            </div>
          </Link>

          {/* Dining */}
          <Link
            href="/collections#dining"
            className="reveal reveal-d2 img-zoom relative block overflow-hidden group aspect-[4/3]"
          >
            <img src={DINING_IMAGES[0]} alt="Dining Room" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 sm:p-6">
              <h3 className="font-display text-white text-2xl sm:text-3xl font-light">Dining Room</h3>
              <div className="flex items-center gap-2 mt-1.5 text-white/60 text-[8px] tracking-[2px] uppercase">
                <span>View Collection</span><ArrowRight size={9} />
              </div>
            </div>
          </Link>
        </div>

        <div className="text-center mt-7 sm:mt-8 reveal">
          <Link href="/collections"
            className="inline-flex items-center gap-2 text-[9px] tracking-[3px] uppercase text-[#1A1210] hover:text-[#B8925A] transition-colors border-b border-[#1A1210]/20 pb-0.5 hover:border-[#B8925A]">
            View All Collections <ArrowRight size={10} />
          </Link>
        </div>
      </section>

      {/* ── SHOWROOM CTA BANNER ───────────────────────────────────────────── */}
      <section className="relative h-[380px] sm:h-[460px] md:h-[520px] flex items-center justify-center overflow-hidden">
        <img src={HERO_2} alt="QOYA Showroom" loading="lazy"
          className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#1A1210]/60" />
        <div className="relative z-10 text-center px-6 max-w-lg mx-auto reveal">
          <p className="text-[8px] tracking-[5px] uppercase text-[#B8925A] mb-4">Experience In Person</p>
          <h2 className="font-display font-light text-white text-3xl sm:text-4xl md:text-5xl mb-4">
            Visit Our Showrooms
          </h2>
          <div className="w-8 h-px bg-[#B8925A] mx-auto mb-5" />
          <p className="text-[11px] sm:text-[12px] text-white/55 leading-relaxed mb-8">
            Two flagship showrooms in Cairo, designed to inspire. See, touch, and experience our collections firsthand.
          </p>
          <Link href="/stores"
            className="inline-flex items-center gap-3 border border-white/50 text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-8 py-3.5 sm:py-4 hover:bg-white hover:text-[#1A1210] transition-all duration-300">
            Find a Showroom <ArrowRight size={11} />
          </Link>
        </div>
      </section>

      {/* ── GALLERY STRIP ─────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 md:py-28 px-4 sm:px-8 md:px-14 max-w-[1440px] mx-auto">
        <div className="flex items-end justify-between mb-7 sm:mb-10 reveal">
          <div>
            <p className="text-[8px] tracking-[4px] uppercase text-[#B8925A] mb-2">Photography</p>
            <h2 className="font-display font-light text-[#1A1210] text-3xl sm:text-4xl md:text-5xl">Our Gallery</h2>
          </div>
          <Link href="/gallery"
            className="hidden sm:inline-flex items-center gap-2 text-[9px] tracking-[3px] uppercase text-[#7A6A59] hover:text-[#B8925A] transition-colors">
            View All <ArrowRight size={10} />
          </Link>
        </div>

        {/* 2 cols mobile / 3 tablet / 6 desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5">
          {[...LIVING_IMAGES.slice(1, 4), ...DINING_IMAGES.slice(1, 4)].map((src, i) => (
            <Link key={src} href="/gallery"
              className={`reveal reveal-d${(i % 4) + 1} img-zoom aspect-[3/4] block`}>
              <img src={src} alt="QOYA furniture" loading="lazy"
                className="w-full h-full object-cover" />
            </Link>
          ))}
        </div>

        <div className="text-center mt-6 sm:hidden reveal">
          <Link href="/gallery"
            className="text-[9px] tracking-[3px] uppercase text-[#7A6A59] hover:text-[#B8925A] transition-colors">
            View Full Gallery →
          </Link>
        </div>
      </section>

      {/* ── ABOUT SPLIT ───────────────────────────────────────────────────── */}
      <section className="bg-[#EDEBE4]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px]">
            <img src={HERO_3} alt="QOYA craftsmanship" loading="lazy"
              className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-center px-6 sm:px-12 md:px-16 py-12 sm:py-16 md:py-20 reveal">
            <p className="text-[8px] tracking-[4px] uppercase text-[#B8925A] mb-4">Our Story</p>
            <h2 className="font-display font-light text-[#1A1210] text-3xl sm:text-4xl md:text-5xl leading-tight mb-4">
              Where Artistry<br />Meets Living
            </h2>
            <div className="w-8 h-px bg-[#B8925A] mb-6" />
            <p className="text-[12px] sm:text-[13px] text-[#7A6A59] leading-relaxed mb-3">
              QOYA was born from a deep appreciation of classical European furniture traditions, reimagined for the modern Egyptian home. Every piece carries the weight of skilled hands, premium materials, and a vision for timeless living.
            </p>
            <p className="text-[12px] sm:text-[13px] text-[#7A6A59] leading-relaxed mb-8">
              From hand-carved frames to hand-selected upholstery fabrics, our craftsmanship is the soul of every collection.
            </p>
            <Link href="/about"
              className="inline-flex items-center gap-2 text-[9px] tracking-[3px] uppercase text-[#1A1210] hover:text-[#B8925A] transition-colors border-b border-[#1A1210]/20 pb-0.5 hover:border-[#B8925A] w-fit">
              Our Story <ArrowRight size={10} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── STORES ────────────────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 md:py-28 px-4 sm:px-8 md:px-14 max-w-[1440px] mx-auto">
        <div className="text-center mb-8 sm:mb-12 reveal">
          <p className="text-[8px] tracking-[4px] uppercase text-[#B8925A] mb-2">Two Locations</p>
          <h2 className="font-display font-light text-[#1A1210] text-3xl sm:text-4xl md:text-5xl">Find Us in Cairo</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {STORES.map((s, i) => (
            <div key={s.id}
              className={`reveal reveal-d${i + 1} bg-[#EDEBE4] p-6 sm:p-8`}>
              <div className="flex items-start gap-3 mb-4">
                <MapPin size={15} className="text-[#B8925A] mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-display text-xl sm:text-2xl text-[#1A1210] font-light">{s.name}</h3>
                  <p className="text-[11px] text-[#7A6A59] mt-0.5">{s.area}</p>
                </div>
              </div>
              <div className="border-t border-[#1A1210]/10 pt-4 mb-5">
                {s.hours.map((h) => (
                  <div key={h.days} className="flex justify-between text-[11px] text-[#7A6A59] py-1">
                    <span>{h.days}</span><span>{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <a href={`tel:${s.phone}`}
                  className="flex items-center gap-1.5 text-[10px] text-[#1A1210] hover:text-[#B8925A] transition-colors">
                  <Phone size={11} />{s.phone}
                </a>
                <a href={s.mapsLink} target="_blank" rel="noopener noreferrer"
                  className="ml-auto text-[9px] tracking-[2px] uppercase text-[#B8925A] hover:text-[#1A1210] transition-colors flex items-center gap-1">
                  Directions <ArrowRight size={9} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────────────────── */}
      <section className="bg-[#1A1210] py-16 sm:py-20 md:py-24 px-6 text-center">
        <p className="text-[8px] tracking-[5px] uppercase text-[#B8925A] mb-4 reveal">Begin Your Journey</p>
        <h2 className="font-display font-light text-white text-3xl sm:text-4xl md:text-5xl mb-4 reveal">
          Let&rsquo;s Create Your Perfect Home
        </h2>
        <div className="w-8 h-px bg-[#B8925A] mx-auto mb-5 reveal" />
        <p className="text-[11px] sm:text-[12px] text-white/45 mb-10 max-w-sm mx-auto reveal">
          Contact our team for a personalised consultation, or visit one of our showrooms.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center reveal">
          <Link href="/contact"
            className="inline-flex items-center justify-center gap-3 bg-[#B8925A] text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-8 sm:px-10 py-3.5 sm:py-4 hover:bg-white hover:text-[#1A1210] transition-all duration-300 w-full sm:w-auto">
            Send an Inquiry <ArrowRight size={11} />
          </Link>
          <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border border-white/25 text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-8 sm:px-10 py-3.5 sm:py-4 hover:border-white transition-all duration-300 w-full sm:w-auto">
            WhatsApp Us
          </a>
        </div>
      </section>

    </div>
  );
}
