import type { Metadata } from "next";
import Link from "next/link";
import { I } from "@/lib/images";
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
      <section className="relative h-[50vh] min-h-[360px] sm:min-h-[420px] flex items-end overflow-hidden">
        <img
          src={I.m26}
          alt="QOYA Showroom"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1210]/80 via-[#1A1210]/30 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 md:px-16 pb-10 sm:pb-14">
          <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-2 sm:mb-3">Our Showrooms</p>
          <h1 className="font-display font-light text-white" style={{ fontSize: "clamp(36px, 8vw, 80px)" }}>
            Visit Us
          </h1>
        </div>
      </section>

      {/* ── INTRO ───────────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 py-10 sm:py-16 text-center reveal">
        <p className="text-[8px] sm:text-[9px] tracking-[4px] uppercase text-[#B8925A] mb-3">Two Locations in Cairo</p>
        <h2 className="font-display font-light text-[#1A1210] text-2xl sm:text-3xl md:text-4xl mb-4">
          Experience QOYA In Person
        </h2>
        <div className="w-10 h-px bg-[#B8925A] mx-auto mb-5" />
        <p className="text-[12px] sm:text-[13px] text-[#7A6A59] max-w-xl mx-auto">
          Our showrooms are designed to inspire. See, touch, and experience the full depth of our collections before making your selection.
        </p>
      </section>

      {/* ── STORE CARDS ─────────────────────────────────────────────────────── */}
      {STORES.map((store, i) => (
        <section
          key={store.id}
          className={`pb-10 sm:pb-16 ${i % 2 === 1 ? "bg-[#EDEBE4] pt-10 sm:pt-16" : ""}`}
        >
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16">
            <div className={`grid grid-cols-1 lg:grid-cols-2 shadow-sm overflow-hidden reveal`}>

              {/* MAP */}
              <div className={`relative h-[260px] sm:h-[380px] lg:h-[420px] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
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
              <div className={`bg-white p-6 sm:p-10 md:p-12 flex flex-col justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="flex items-start gap-3 mb-5">
                  <MapPin size={16} className="text-[#B8925A] mt-1 shrink-0" />
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl md:text-3xl text-[#1A1210] font-light mb-1">
                      {store.name}
                    </h2>
                    <p className="text-[11px] sm:text-[12px] text-[#7A6A59]">{store.area}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-7">
                  <div className="flex items-start gap-3">
                    <Navigation size={13} className="text-[#B8925A] mt-0.5 shrink-0" />
                    <p className="text-[11px] sm:text-[12px] text-[#7A6A59]">{store.address}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={13} className="text-[#B8925A] shrink-0" />
                    <a href={`tel:${store.phone}`} className="text-[11px] sm:text-[12px] text-[#7A6A59] hover:text-[#B8925A] transition-colors">
                      {store.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={13} className="text-[#B8925A] mt-0.5 shrink-0" />
                    <div className="space-y-0.5">
                      {store.hours.map((h) => (
                        <div key={h.days} className="text-[11px] sm:text-[12px] text-[#7A6A59]">
                          <span className="font-medium text-[#1A1210]">{h.days}:</span> {h.time}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={store.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#1A1210] text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-6 py-3.5 hover:bg-[#B8925A] transition-colors duration-300"
                  >
                    Get Directions <ArrowRight size={10} />
                  </a>
                  <a
                    href={`tel:${store.phone}`}
                    className="inline-flex items-center justify-center gap-2 border border-[#1A1210]/20 text-[#1A1210] text-[8px] sm:text-[9px] tracking-[3px] uppercase px-6 py-3.5 hover:border-[#B8925A] hover:text-[#B8925A] transition-all"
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
      <section className="bg-[#1A1210] py-14 sm:py-20 px-6 text-center reveal">
        <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-4">Can&rsquo;t Visit?</p>
        <h2 className="font-display font-light text-white text-3xl sm:text-4xl md:text-5xl mb-4">
          Contact Us Online
        </h2>
        <p className="text-[11px] sm:text-[12px] text-white/50 mb-8 max-w-sm mx-auto">
          Our team will be happy to assist you via phone, WhatsApp, or email.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 border border-white/30 text-white text-[8px] sm:text-[9px] tracking-[3px] uppercase px-8 py-3.5 sm:py-4 hover:bg-white hover:text-[#1A1210] transition-all duration-300 w-full sm:w-auto"
          >
            Send an Inquiry <ArrowRight size={11} />
          </Link>
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border border-[#B8925A] text-[#B8925A] text-[8px] sm:text-[9px] tracking-[3px] uppercase px-8 py-3.5 sm:py-4 hover:bg-[#B8925A] hover:text-white transition-all duration-300 w-full sm:w-auto"
          >
            WhatsApp Us
          </a>
        </div>
      </section>

    </div>
  );
}
