import type { Metadata } from "next";
import Link from "next/link";
import { img, MAR25 } from "@/lib/images";
import { STORES, SITE } from "@/lib/data";
import { MapPin, Phone, Clock, Navigation, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Stores",
  description: "Visit QOYA's two flagship showrooms in Cairo — Nasr City and Axis Mall, New Cairo.",
};

export default function StoresPage() {
  return (
    <div className="bg-[#FAF8F3]">

      {/* ── PAGE HEADER ─────────────────────────────────────────────────────── */}
      <section className="relative h-[50vh] min-h-[380px] flex items-end overflow-hidden">
        <img
          src={img(MAR25[25], "w1920")}
          alt="QOYA Showroom"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1510]/80 via-[#1C1510]/30 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 md:px-16 pb-14">
          <p className="text-[9px] tracking-[5px] uppercase text-[#B8935A] mb-3">Our Showrooms</p>
          <h1 className="font-display font-light text-white text-5xl sm:text-6xl md:text-7xl">Visit Us</h1>
        </div>
      </section>

      {/* ── INTRO ───────────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 py-14 sm:py-20 text-center reveal">
        <p className="text-[9px] tracking-[4px] uppercase text-[#B8935A] mb-3">Two Locations in Cairo</p>
        <h2 className="font-display font-light text-[#1C1510] text-3xl sm:text-4xl mb-4">Experience QOYA In Person</h2>
        <div className="w-10 h-px bg-[#B8935A] mx-auto mb-5" />
        <p className="text-[13px] text-[#7A6A59] max-w-xl mx-auto">
          Our showrooms are designed to inspire. See, touch, and experience the full depth of our collections before making your selection.
        </p>
      </section>

      {/* ── STORE CARDS ─────────────────────────────────────────────────────── */}
      {STORES.map((store, i) => (
        <section
          key={store.id}
          className={`pb-16 sm:pb-24 ${i % 2 === 1 ? "bg-[#EDE8DF]" : ""}`}
        >
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16">

            {i % 2 === 1 && <div className="pt-16 sm:pt-24" />}

            <div className={`grid lg:grid-cols-2 gap-0 shadow-sm overflow-hidden reveal`}>

              {/* MAP */}
              <div className={`relative h-[320px] sm:h-[420px] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <iframe
                  src={store.mapEmbed}
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map for ${store.name}`}
                />
              </div>

              {/* INFO */}
              <div className={`bg-white p-8 sm:p-12 flex flex-col justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="flex items-start gap-3 mb-6">
                  <MapPin size={18} className="text-[#B8935A] mt-1 shrink-0" />
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl text-[#1C1510] font-light mb-1">
                      {store.name}
                    </h2>
                    <p className="text-[12px] text-[#7A6A59]">{store.area}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <Navigation size={14} className="text-[#B8935A] mt-0.5 shrink-0" />
                    <p className="text-[12px] text-[#7A6A59]">{store.address}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={14} className="text-[#B8935A] shrink-0" />
                    <a href={`tel:${store.phone}`} className="text-[12px] text-[#7A6A59] hover:text-[#B8935A] transition-colors">
                      {store.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={14} className="text-[#B8935A] mt-0.5 shrink-0" />
                    <div className="space-y-0.5">
                      {store.hours.map((h) => (
                        <div key={h.days} className="text-[12px] text-[#7A6A59]">
                          <span className="font-medium text-[#1C1510]">{h.days}:</span> {h.time}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <a
                    href={store.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#1C1510] text-white text-[9px] tracking-[3px] uppercase px-6 py-3 hover:bg-[#B8935A] transition-colors duration-300"
                  >
                    Get Directions <ArrowRight size={10} />
                  </a>
                  <a
                    href={`tel:${store.phone}`}
                    className="inline-flex items-center gap-2 border border-[#1C1510]/20 text-[#1C1510] text-[9px] tracking-[3px] uppercase px-6 py-3 hover:border-[#B8935A] hover:text-[#B8935A] transition-all"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── BOOK APPOINTMENT ────────────────────────────────────────────────── */}
      <section className="bg-[#1C1510] py-16 sm:py-20 px-6 text-center reveal">
        <p className="text-[9px] tracking-[5px] uppercase text-[#B8935A] mb-4">Can't Visit?</p>
        <h2 className="font-display font-light text-white text-4xl sm:text-5xl mb-4">
          Contact Us Online
        </h2>
        <p className="text-[12px] text-white/50 mb-8 max-w-sm mx-auto">
          Our team will be happy to assist you via phone, WhatsApp, or email.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 border border-white/30 text-white text-[9px] tracking-[3px] uppercase px-8 py-4 hover:bg-white hover:text-[#1C1510] transition-all duration-300"
          >
            Send an Inquiry <ArrowRight size={12} />
          </Link>
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border border-[#B8935A] text-[#B8935A] text-[9px] tracking-[3px] uppercase px-8 py-4 hover:bg-[#B8935A] hover:text-white transition-all duration-300"
          >
            WhatsApp Us
          </a>
        </div>
      </section>

    </div>
  );
}
