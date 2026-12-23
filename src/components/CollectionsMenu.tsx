"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

export default function CollectionsMenu({ mobile = false, onNavigate, categories: COLLECTION_CATEGORIES, label, allLabel }: {
  mobile?: boolean;
  onNavigate?: () => void;
  categories: { slug: string; title: string }[];
  label: string;
  allLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const navigate = () => { setOpen(false); onNavigate?.(); };

  return (
    <div ref={container} className={mobile ? "border-b border-brown/10" : "relative"}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={id}
        onClick={() => setOpen(!open)}
        className={mobile
          ? "flex w-full items-center justify-between px-6 py-[15px] text-brown hover:text-gold font-display font-light text-[clamp(20px,4.5vw,24px)]"
          : "flex items-center gap-2 text-[10px] tracking-[3px] uppercase text-brown hover:text-gold transition-colors duration-300 cursor-pointer"}>
        {label}
        <ChevronDown size={mobile ? 18 : 12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div id={id} className={mobile
          ? "bg-surface2 px-6 pb-3"
          : "absolute left-0 top-full z-10 mt-5 w-72 border border-brown/15 bg-ivory p-2 shadow-lg shadow-brown/10"}>
          <Link href="/collections" onClick={navigate}
            className="block px-3 py-3 text-[10px] tracking-[2px] uppercase text-gold hover:bg-surface">
            {allLabel}
          </Link>
          {COLLECTION_CATEGORIES.map((category) => {
            const href = `/collections/${category.slug}`;
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link key={category.slug} href={href} onClick={navigate}
                aria-current={pathname === href ? "page" : undefined}
                className={`block px-3 py-3 text-sm transition-colors cursor-pointer ${active ? "bg-surface text-brown" : "text-brown hover:bg-surface"}`}
              >
                {category.title}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
