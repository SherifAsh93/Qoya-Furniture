import type { Metadata } from "next";
import { I } from "@/lib/images";
import { SITE, STORES } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with QOYA Furniture. Send an inquiry, call, WhatsApp, or visit one of our Cairo showrooms.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#FAF8F3]">

      {/* ── PAGE HEADER ─────────────────────────────────────────────────────── */}
      <section className="relative h-[45vh] min-h-[320px] sm:min-h-[380px] flex items-end overflow-hidden">
        <img
          src={I.m31}
          alt="QOYA Contact"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1210]/80 via-[#1A1210]/30 to-transparent" />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-10 md:px-16 pb-10 sm:pb-14">
          <p className="text-[8px] sm:text-[9px] tracking-[5px] uppercase text-[#B8925A] mb-2 sm:mb-3">We&rsquo;re Here</p>
          <h1 className="font-display font-light text-white" style={{ fontSize: "clamp(36px, 8vw, 80px)" }}>
            Get in Touch
          </h1>
        </div>
      </section>

      {/* ── MAIN CONTACT AREA ───────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-16 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[58%_42%] gap-10 lg:gap-16">

          {/* LEFT — FORM */}
          <div className="reveal">
            <p className="text-[8px] sm:text-[9px] tracking-[4px] uppercase text-[#B8925A] mb-3">Send a Message</p>
            <h2 className="font-display font-light text-[#1A1210] text-2xl sm:text-3xl md:text-4xl mb-2">
              Tell Us About Your Space
            </h2>
            <p className="text-[11px] sm:text-[12px] text-[#7A6A59] mb-8">
              We&rsquo;ll respond within 24 hours with a personalised recommendation.
            </p>
            <ContactForm />
          </div>

          {/* RIGHT — CONTACT INFO */}
          <div className="reveal reveal-d2 lg:pl-8 lg:border-l border-[#1A1210]/10">
            <p className="text-[8px] sm:text-[9px] tracking-[4px] uppercase text-[#B8925A] mb-6">Reach Us Directly</p>

            {/* Quick contacts */}
            <div className="space-y-5 mb-8">
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#25D366] flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="white" width={16} height={16}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.524 3.656 1.438 5.168L2.048 22l4.979-1.304A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.96 7.96 0 01-4.066-1.11l-.291-.173-3.003.787.803-2.93-.19-.302A7.96 7.96 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[8px] sm:text-[9px] tracking-[2px] uppercase text-[#7A6A59]">WhatsApp</p>
                  <p className="text-[12px] sm:text-[13px] text-[#1A1210] group-hover:text-[#B8925A] transition-colors">{SITE.phone}</p>
                </div>
              </a>

              <a href={`tel:${SITE.phone}`} className="flex items-center gap-4 group">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#EDEBE4] flex items-center justify-center shrink-0">
                  <Phone size={15} className="text-[#B8925A]" />
                </div>
                <div>
                  <p className="text-[8px] sm:text-[9px] tracking-[2px] uppercase text-[#7A6A59]">Phone</p>
                  <p className="text-[12px] sm:text-[13px] text-[#1A1210] group-hover:text-[#B8925A] transition-colors">{SITE.phone}</p>
                </div>
              </a>

              <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 group">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#EDEBE4] flex items-center justify-center shrink-0">
                  <Mail size={15} className="text-[#B8925A]" />
                </div>
                <div>
                  <p className="text-[8px] sm:text-[9px] tracking-[2px] uppercase text-[#7A6A59]">Email</p>
                  <p className="text-[12px] sm:text-[13px] text-[#1A1210] group-hover:text-[#B8925A] transition-colors">{SITE.email}</p>
                </div>
              </a>
            </div>

            {/* Social */}
            <div className="border-t border-[#1A1210]/10 pt-6 mb-8">
              <p className="text-[8px] sm:text-[9px] tracking-[3px] uppercase text-[#7A6A59] mb-4">Follow Us</p>
              <div className="flex gap-3">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#EDEBE4] flex items-center justify-center hover:bg-[#B8925A] transition-colors group"
                >
                  <Instagram size={14} className="text-[#7A6A59] group-hover:text-white transition-colors" />
                </a>
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#EDEBE4] flex items-center justify-center hover:bg-[#B8925A] transition-colors group"
                >
                  <Facebook size={14} className="text-[#7A6A59] group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>

            {/* Opening hours summary */}
            <div className="border-t border-[#1A1210]/10 pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={13} className="text-[#B8925A]" />
                <p className="text-[8px] sm:text-[9px] tracking-[3px] uppercase text-[#7A6A59]">Showroom Hours</p>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#1A1210]">Saturday – Thursday</span>
                  <span className="text-[#7A6A59]">10:00 AM – 10:00 PM</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#1A1210]">Friday</span>
                  <span className="text-[#7A6A59]">12:00 PM – 10:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STORE CARDS WITH MAPS ────────────────────────────────────────────── */}
      <section className="bg-[#EDEBE4] py-12 sm:py-20 px-5 sm:px-10 md:px-16">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-8 sm:mb-10 reveal">
            <p className="text-[8px] sm:text-[9px] tracking-[4px] uppercase text-[#B8925A] mb-2">Our Showrooms</p>
            <h2 className="font-display font-light text-[#1A1210] text-2xl sm:text-3xl md:text-4xl">
              Visit Us in Cairo
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {STORES.map((store, i) => (
              <div key={store.id} className={`reveal reveal-d${i + 1} bg-white overflow-hidden`}>
                <iframe
                  src={store.mapEmbed}
                  className="w-full h-[220px] sm:h-[260px] border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map for ${store.name}`}
                />
                <div className="p-5 sm:p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin size={15} className="text-[#B8925A] mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-display text-lg sm:text-xl text-[#1A1210] font-light">{store.name}</h3>
                      <p className="text-[10px] sm:text-[11px] text-[#7A6A59] mt-0.5">{store.area}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <a href={`tel:${store.phone}`}
                      className="text-[10px] sm:text-[11px] text-[#7A6A59] hover:text-[#B8925A] transition-colors flex items-center gap-1.5">
                      <Phone size={10} /> {store.phone}
                    </a>
                    <a
                      href={store.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[8px] sm:text-[9px] tracking-[2px] uppercase text-[#B8925A] hover:text-[#1A1210] transition-colors flex items-center gap-1"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
