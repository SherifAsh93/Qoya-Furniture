"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { img, ALL_IMAGES, MAR25, SEP25 } from "@/lib/images";

type Filter = "all" | "mar25" | "sep25";

export default function GalleryGrid() {
  const [filter,    setFilter]    = useState<Filter>("all");
  const [lightbox,  setLightbox]  = useState<string | null>(null);
  const [current,   setCurrent]   = useState(0);

  const images =
    filter === "mar25" ? MAR25 :
    filter === "sep25" ? SEP25 :
    ALL_IMAGES;

  const open = (index: number) => {
    setCurrent(index);
    setLightbox(images[index]);
  };
  const close = () => setLightbox(null);
  const prev  = () => { const i = (current - 1 + images.length) % images.length; setCurrent(i); setLightbox(images[i]); };
  const next  = () => { const i = (current + 1) % images.length;                 setCurrent(i); setLightbox(images[i]); };

  const filters: { key: Filter; label: string }[] = [
    { key: "all",   label: "All" },
    { key: "mar25", label: "Collection 2025 A" },
    { key: "sep25", label: "Collection 2025 B" },
  ];

  return (
    <>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-3 mb-8">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`text-[9px] tracking-[3px] uppercase px-5 py-2.5 border transition-all duration-300 ${
              filter === f.key
                ? "bg-[#1C1510] border-[#1C1510] text-white"
                : "border-[#1C1510]/25 text-[#7A6A59] hover:border-[#B8935A] hover:text-[#B8935A]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
        {images.map((id, i) => (
          <div
            key={id}
            className="break-inside-avoid img-zoom cursor-pointer"
            onClick={() => open(i)}
          >
            <img
              src={img(id, "w800")}
              alt={`QOYA furniture ${i + 1}`}
              loading="lazy"
              className="w-full h-auto block"
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={close}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
            onClick={close}
          >
            <X size={28} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-2"
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            <ChevronLeft size={32} />
          </button>
          <img
            src={img(lightbox, "w1920")}
            alt="QOYA furniture"
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-2"
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            <ChevronRight size={32} />
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/40 text-[11px] tracking-widest">
            {current + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
