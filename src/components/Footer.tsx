import Link from "next/link";
import { SITE, STORES } from "@/lib/data";
import { Instagram, Facebook, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1C1510] text-white/70">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <p className="font-display text-white text-3xl tracking-[6px] mb-4">QOYA</p>
            <p className="text-[11px] leading-relaxed text-white/50 max-w-[200px]">
              Crafted for the refined home. Neo-classical furniture designed and crafted in Cairo.
            </p>
            <div className="flex gap-4 mt-5">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer"
                className="text-white/50 hover:text-[#B8935A] transition-colors">
                <Instagram size={16} />
              </a>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer"
                className="text-white/50 hover:text-[#B8935A] transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[9px] tracking-[3px] uppercase text-white/40 mb-4">Explore</p>
            <ul className="space-y-2.5">
              {[
                { label: "Collections", href: "/collections" },
                { label: "Gallery",     href: "/gallery" },
                { label: "About Us",    href: "/about" },
                { label: "Stores",      href: "/stores" },
                { label: "Contact",     href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}
                    className="text-[11px] tracking-wide text-white/60 hover:text-[#B8935A] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stores */}
          <div>
            <p className="text-[9px] tracking-[3px] uppercase text-white/40 mb-4">Our Showrooms</p>
            <ul className="space-y-4">
              {STORES.map((s) => (
                <li key={s.id}>
                  <p className="text-[11px] text-white/80 font-medium">{s.name}</p>
                  <p className="text-[10px] text-white/45 mt-0.5">{s.area}</p>
                  <a href={s.mapsLink} target="_blank" rel="noopener noreferrer"
                    className="text-[10px] text-[#B8935A] hover:text-white transition-colors">
                    Get Directions →
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[9px] tracking-[3px] uppercase text-white/40 mb-4">Get in Touch</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-[11px] text-white/60">
                <Phone size={12} className="text-[#B8935A] shrink-0" />
                <a href={`tel:${SITE.phone}`} className="hover:text-white transition-colors">{SITE.phone}</a>
              </li>
              <li className="flex items-center gap-2 text-[11px] text-white/60">
                <Mail size={12} className="text-[#B8935A] shrink-0" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">{SITE.email}</a>
              </li>
            </ul>
            <Link href="/contact"
              className="inline-block mt-6 border border-white/20 text-white/70 text-[9px] tracking-[3px] uppercase px-5 py-2.5 hover:border-[#B8935A] hover:text-[#B8935A] transition-all">
              Send an Inquiry
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[10px] text-white/30">
            © {new Date().getFullYear()} QOYA Furniture. All rights reserved.
          </p>
          <Link href="/privacy" className="text-[10px] text-white/30 hover:text-white/60 transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
