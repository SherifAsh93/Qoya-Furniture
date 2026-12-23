"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import CollectionsMenu from "@/components/CollectionsMenu";
import BrandLogo from "@/components/BrandLogo";
import LogoLink from "@/components/LogoLink";
import type { SiteSettings } from "@/lib/content-schema";
type Props = { settings: SiteSettings; categories: { slug: string; title: string }[] };

export default function Navbar(props: Props) {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} {...props} />;
}

function Navigation({ pathname, settings: SITE, categories }: Props & { pathname: string }) {
  const NAV = SITE.navigation;
  const split = Math.ceil(NAV.length / 2);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const close = () => { setOpen(false); menuButton.current?.focus(); };
  const desktopLink = "text-[10px] tracking-[3px] uppercase text-brown hover:text-gold transition-colors duration-300 cursor-pointer";
  const navLink = (link: SiteSettings["navigation"][number], i: number) => <Link key={i} href={link.href} className={desktopLink}>{link.label}</Link>;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-ivory border-b border-brown/15">
        <div className="px-5 sm:px-8 flex items-center justify-between h-20 sm:h-24">
          <button ref={menuButton} onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}
            aria-controls="mobile-menu" className="text-brown hover:text-gold transition-colors inline-flex items-center justify-center size-11 -ml-2 lg:hidden">
            <Menu size={26} />
          </button>
          <nav aria-label="Main navigation" className="hidden lg:flex flex-1 flex-wrap items-center gap-x-7 gap-y-3">
            {NAV.slice(0, split).map(navLink)}
          </nav>
          <LogoLink className="shrink-0 lg:mx-8">
            <BrandLogo priority src={SITE.logo} name={SITE.name} />
          </LogoLink>
          <nav aria-label="Company navigation" className="hidden lg:flex flex-1 flex-wrap justify-end items-center gap-x-7 gap-y-3">
            {NAV.slice(split).map(navLink)}
          </nav>
        </div>
      </header>

      <div id="mobile-menu" aria-hidden={!open} inert={!open}
        className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ivory text-brown lg:hidden transition-opacity duration-300 ${open ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"}`}>
        <div className="flex shrink-0 items-center justify-between px-5 sm:px-8 h-20 sm:h-24 border-b border-brown/15">
          <button ref={closeButton} onClick={close} aria-label="Close menu" className="text-brown hover:text-gold inline-flex items-center justify-center size-11 -ml-2"><X size={26} /></button>
          <LogoLink onNavigate={close}><BrandLogo src={SITE.logo} name={SITE.name} /></LogoLink>
        </div>
        <nav aria-label="Mobile navigation" className="flex-1 flex flex-col pt-5">
          {NAV.map((link, i) => link.href === "/collections" ? <CollectionsMenu key={`${i}-${open}`} mobile onNavigate={close} categories={categories} label={link.label} allLabel={SITE.collectionLabels.all} /> : <Link key={i} href={link.href} onClick={close}
            aria-current={pathname === link.href ? "page" : undefined}
            className={`px-6 py-[15px] border-b border-brown/10 font-display text-[clamp(20px,4.5vw,24px)] transition-colors cursor-pointer ${pathname === link.href ? "bg-surface text-brown" : "text-brown hover:bg-surface2"}`}>
            {link.label}
          </Link>)}
        </nav>
        <div className="flex shrink-0 items-center justify-between gap-4 px-6 py-6 border-t border-brown/15">
          <div className="flex gap-5 text-[9px] tracking-[2px] uppercase text-muted">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brown">Instagram</a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-brown">Facebook</a>
          </div>
          <Link href="/contact" onClick={close} className="button-outline text-[9px] tracking-[2px] uppercase px-4 py-2.5">Inquiry</Link>
        </div>
      </div>
    </>
  );
}
