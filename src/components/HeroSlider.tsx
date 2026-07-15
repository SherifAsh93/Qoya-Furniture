"use client";

import { useEffect, useState } from "react";
import { I } from "@/lib/images";

const SLIDES = [I.m4, I.m21, I.s2, I.m2, I.o2];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [loaded,  setLoaded]  = useState<boolean[]>(SLIDES.map((_, i) => i === 0));

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((i) => (i + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#1A1210]">

      {/* Slides */}
      {SLIDES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt="QOYA Furniture"
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "auto"}
          onLoad={() => setLoaded((prev) => { const n = [...prev]; n[i] = true; return n; })}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
            i === current && loaded[i] ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-black/25" />

      {/* Pill scroll indicator */}
      <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2">
        <div className="scroll-pill" />
      </div>

    </section>
  );
}
