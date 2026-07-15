import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import {
  LIVING_IMAGES, DINING_IMAGES, BEDROOM_IMAGES, ACCENT_IMAGES,
  I,
} from "@/lib/images";
import { SITE, STORES } from "@/lib/data";
import { ArrowRight, MapPin, Phone } from "lucide-react";

function CollectionSection({
  image, label, sub, href, index,
}: {
  image: string; label: string; sub: string; href: string; index: number;
}) {
  return (
    <Link href={href} className="relative block h-screen overflow-hidden group cursor-pointer">
      <img src={image} alt={label} loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]" />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/38 transition-colors duration-700" />

      <div className="absolute bottom-10 sm:bottom-14 left-6 sm:left-14">
        <p className="text-[7px] sm:text-[8px] tracking-[5px] uppercase text-white/40 mb-2 sm:mb-3">Explore Collection</p>
        <h2 className="font-display font-light text-white leading-none"
          style={{ fontSize: "clamp(36px, 6vw, 80px)" }}>
          {label}
        </h2>
        <p className="text-[11px] sm:text-[12px] text-white/45 mt-2 sm:mt-3 max-w-xs">{sub}</p>
      </div>

      <div className="absolute bottom-10 sm:bottom-14 right-6 sm:right-14">
        <div className="w-10 h-10 sm:w-12 sm:h-12 border border-white/20 flex items-center justify-center group-hover:border-white/55 transition-all duration-500">
          <ArrowRight size={14} className="text-white/45 group-hover:text-white transition-colors duration-500" />
        </div>
      </div>

      <p className="absolute top-6 sm:top-8 right-6 sm:right-14 text-[9px] tracking-[4px] text-white/20">
        0{index + 1}
      </p>
    </Link>
  );
}

const COLLECTIONS = [
  { image: LIVING_IMAGES[2],  label: "Living Room",   sub: "Curved silhouettes & classical craftsmanship", href: "/collections#living"  },
  { image: BEDROOM_IMAGES[3], label: "Bedroom",       sub: "Serene retreats, hand-carved frames",          href: "/collections#bedroom" },
  { image: DINING_IMAGES[2],  label: "Dining Room",   sub: "Marble surfaces & ornate carvings",            href: "/collections#dining"  },
  { image: ACCENT_IMAGES[2],  label: "Accent Pieces", sub: "The finishing touches of refinement",          href: "/collections#accent"  },
];

export default function HomePage() {
  return (
    <div className="bg-[#FAF8F3]">

      <HeroSlider />

      {COLLECTIONS.map((col, i) => (
        <CollectionSection key={col.label} {...col} index={i} />
      ))}

      {/* About split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh]">
        <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
          <img src={I.m21} alt="QOYA craftsmanship" loading="lazy"
            className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="flex flex-col justify-center px-7 sm:px-14 md:px-20 py-16 sm:py-20 bg-[#FAF8F3] reveal">
          <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-5">Our Story</p>
          <h2 className="font-display font-light text-[#1A1210] leading-tight mb-4"
            style={{ fontSize: "clamp(30px, 4vw, 56px)" }}>
            Where Artistry<br />Meets Living
          </h2>
          <div className="w-8 h-px bg-[#B8925A] mb-6" />
          <p className="text-[12px] sm:text-[13px] text-[#7A6A59] leading-relaxed mb-3">
            QOYA was founded on the belief that a home should be more than a space — it should be an expression of who you are. Drawing from neo-classical European design, we craft furniture that carries the weight of tradition while embracing the demands of modern living.
          </p>
          <p className="text-[12px] sm:text-[13px] text-[#7A6A59] leading-relaxed mb-8">
            Every carved frame, every hand-selected fabric, every brushed brass detail is chosen with one purpose — to make your home extraordinary.
          </p>
          <Link href="/about"
            className="inline-flex items-center gap-2 text-[9px] tracking-[3px] uppercase text-[#1A1210] hover:text-[#B8925A] transition-colors border-b border-[#1A1210]/20 pb-0.5 hover:border-[#B8925A] w-fit">
            Our Story <ArrowRight size={10} />
          </Link>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="bg-[#EDEBE4] py-1">
        <div className="grid grid-cols-2 sm:grid-cols-4">
          {[I.m8, I.s6, I.m15, I.s12].map((src, i) => (
            <Link key={src} href="/gallery" className={`img-zoom block aspect-square reveal reveal-d${i + 1}`}>
              <img src={src} alt="QOYA Gallery" loading="lazy" className="w-full h-full object-cover" />
            </Link>
          ))}
        </div>
        <div className="text-center py-7">
          <Link href="/gallery"
            className="text-[8px] sm:text-[9px] tracking-[4px] uppercase text-[#1A1210] hover:text-[#B8925A] transition-colors border-b border-[#1A1210]/20 pb-0.5 hover:border-[#B8925A]">
            View Full Gallery
          </Link>
        </div>
      </section>

      {/* Stores */}
      <section className="py-16 sm:py-24 px-5 sm:px-10 md:px-16 max-w-[1440px] mx-auto">
        <div className="text-center mb-10 sm:mb-14 reveal">
          <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-3">Two Locations</p>
          <h2 className="font-display font-light text-[#1A1210]"
            style={{ fontSize: "clamp(28px, 4vw, 52px)" }}>Find Us in Cairo</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STORES.map((s, i) => (
            <div key={s.id} className={`reveal reveal-d${i + 1} bg-[#EDEBE4] p-7 sm:p-9`}>
              <div className="flex items-start gap-3 mb-5">
                <MapPin size={14} className="text-[#B8925A] mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-display text-[#1A1210] text-xl sm:text-2xl font-light">{s.name}</h3>
                  <p className="text-[11px] text-[#7A6A59] mt-0.5">{s.area}</p>
                </div>
              </div>
              <div className="border-t border-[#1A1210]/10 pt-4 mb-5">
                {s.hours.map((h) => (
                  <div key={h.days} className="flex justify-between text-[11px] text-[#7A6A59] py-0.5">
                    <span>{h.days}</span><span>{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <a href={`tel:${s.phone}`} className="flex items-center gap-1.5 text-[10px] text-[#1A1210] hover:text-[#B8925A] transition-colors">
                  <Phone size={10} />{s.phone}
                </a>
                <a href={s.mapsLink} target="_blank" rel="noopener noreferrer"
                  className="ml-auto text-[8px] sm:text-[9px] tracking-[2px] uppercase text-[#B8925A] hover:text-[#1A1210] transition-colors flex items-center gap-1">
                  Directions <ArrowRight size={9} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dark CTA */}
      <section className="bg-[#1A1210] py-20 sm:py-28 px-6 text-center">
        <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-5 reveal">Begin Your Journey</p>
        <h2 className="font-display font-light text-white mb-4 reveal"
          style={{ fontSize: "clamp(28px, 4vw, 56px)" }}>
          Let&rsquo;s Create Your Perfect Home
        </h2>
        <div className="w-8 h-px bg-[#B8925A] mx-auto mb-5 reveal" />
        <p className="text-[11px] sm:text-[12px] text-white/40 mb-10 max-w-xs mx-auto reveal">
          Contact our team or visit one of our Cairo showrooms.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center reveal">
          <Link href="/contact"
            className="inline-flex items-center justify-center gap-3 bg-[#B8925A] text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-10 py-4 hover:bg-white hover:text-[#1A1210] transition-all duration-300 w-full sm:w-auto">
            Send an Inquiry <ArrowRight size={11} />
          </Link>
          <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border border-white/25 text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-10 py-4 hover:border-white transition-all duration-300 w-full sm:w-auto">
            WhatsApp Us
          </a>
        </div>
      </section>

    </div>
  );
}
