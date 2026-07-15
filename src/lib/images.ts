// Local image paths (downloaded from Google Drive into /public/images/)
export const I = {
  // ── March 2025 ────────────────────────────────────────────────────────────
  m1:  "/images/mar25/mar25-1.jpg",
  m2:  "/images/mar25/mar25-2.jpg",   // dining room wide ★
  m3:  "/images/mar25/mar25-3.jpg",   // sideboard detail
  m4:  "/images/mar25/mar25-4.jpg",   // living room full scene ★ HERO
  m5:  "/images/mar25/mar25-5.jpg",
  m6:  "/images/mar25/mar25-6.jpg",
  m7:  "/images/mar25/mar25-7.jpg",
  m8:  "/images/mar25/mar25-8.jpg",
  m9:  "/images/mar25/mar25-9.jpg",
  m10: "/images/mar25/mar25-10.jpg",
  m11: "/images/mar25/mar25-11.jpg",
  m12: "/images/mar25/mar25-12.jpg",
  m13: "/images/mar25/mar25-13.jpg",
  m14: "/images/mar25/mar25-14.jpg",
  m15: "/images/mar25/mar25-15.jpg",
  m16: "/images/mar25/mar25-16.jpg",
  m17: "/images/mar25/mar25-17.jpg",
  m18: "/images/mar25/mar25-18.jpg",
  m19: "/images/mar25/mar25-19.jpg",
  m20: "/images/mar25/mar25-20.jpg",
  m21: "/images/mar25/mar25-21.jpg",  // ★ wide hero candidate
  m22: "/images/mar25/mar25-22.jpg",
  m23: "/images/mar25/mar25-23.jpg",
  m24: "/images/mar25/mar25-24.jpg",
  m25: "/images/mar25/mar25-25.jpg",
  m26: "/images/mar25/mar25-26.jpg",  // ★ stores page header
  m27: "/images/mar25/mar25-27.jpg",
  m28: "/images/mar25/mar25-28.jpg",
  m29: "/images/mar25/mar25-29.jpg",
  m30: "/images/mar25/mar25-30.jpg",
  m31: "/images/mar25/mar25-31.jpg",  // ★ contact page header
  m32: "/images/mar25/mar25-32.jpg",
  m33: "/images/mar25/mar25-33.jpg",
  m34: "/images/mar25/mar25-34.jpg",
  m35: "/images/mar25/mar25-35.jpg",
  m36: "/images/mar25/mar25-36.jpg",
  m37: "/images/mar25/mar25-37.jpg",
  m38: "/images/mar25/mar25-38.jpg",
  m39: "/images/mar25/mar25-39.jpg",

  // ── September / October 2025 ───────────────────────────────────────────────
  s2:  "/images/sep25/sep25-2.jpg",   // bedroom detail ★ BEDROOM HERO
  s3:  "/images/sep25/sep25-3.jpg",
  s4:  "/images/sep25/sep25-4.jpg",
  s5:  "/images/sep25/sep25-5.jpg",
  s6:  "/images/sep25/sep25-6.jpg",
  s7:  "/images/sep25/sep25-7.jpg",
  s8:  "/images/sep25/sep25-8.jpg",
  s9:  "/images/sep25/sep25-9.jpg",
  s10: "/images/sep25/sep25-10.jpg",
  s11: "/images/sep25/sep25-11.jpg",
  s12: "/images/sep25/sep25-12.jpg",
  s13: "/images/sep25/sep25-13.jpg",
  s14: "/images/sep25/sep25-14.jpg",
  s15: "/images/sep25/sep25-15.jpg",
  s16: "/images/sep25/sep25-16.jpg",
  s17: "/images/sep25/sep25-17.jpg",
  s19: "/images/sep25/sep25-19.jpg",
  s20: "/images/sep25/sep25-20.jpg",
  s21: "/images/sep25/sep25-21.jpg",
  s22: "/images/sep25/sep25-22.jpg",
  s23: "/images/sep25/sep25-23.jpg",
  s24: "/images/sep25/sep25-24.jpg",
  s25: "/images/sep25/sep25-25.jpg",
  s26: "/images/sep25/sep25-26.jpg",
  s27: "/images/sep25/sep25-27.jpg",
  s28: "/images/sep25/sep25-28.jpg",
  s29: "/images/sep25/sep25-29.jpg",
  s30: "/images/sep25/sep25-30.jpg",
  s31: "/images/sep25/sep25-31.jpg",
  s32: "/images/sep25/sep25-32.jpg",
  s33: "/images/sep25/sep25-33.jpg",
  s34: "/images/sep25/sep25-34.jpg",
  s35: "/images/sep25/sep25-35.jpg",
  s36: "/images/sep25/sep25-36.jpg",
  s37: "/images/sep25/sep25-37.jpg",
  s38: "/images/sep25/sep25-38.jpg",
  s39: "/images/sep25/sep25-39.jpg",
  s40: "/images/sep25/sep25-40.jpg",
  s41: "/images/sep25/sep25-41.jpg",
  s42: "/images/sep25/sep25-42.jpg",
  s43: "/images/sep25/sep25-43.jpg",
  s44: "/images/sep25/sep25-44.jpg",
  s45: "/images/sep25/sep25-45.jpg",
  s48: "/images/sep25/sep25-48.jpg",
  s49: "/images/sep25/sep25-49.jpg",
  s50: "/images/sep25/sep25-50.jpg",
  s51: "/images/sep25/sep25-51.jpg",
  o1:  "/images/sep25/oct25-1.jpg",
  o2:  "/images/sep25/oct25-2.jpg",   // ★ hero candidate
};

// ── Key images ───────────────────────────────────────────────────────────────
export const HERO       = I.m4;   // living room full scene
export const HERO_2     = I.m2;   // dining room wide
export const HERO_3     = I.s2;   // bedroom

// ── Collection cover images ───────────────────────────────────────────────────
export const LIVING_COVER  = I.m4;
export const BEDROOM_COVER = I.s2;
export const DINING_COVER  = I.m2;
export const ACCENT_COVER  = I.m3;

// ── Curated sets per category ─────────────────────────────────────────────────
export const LIVING_IMAGES  = [I.m4, I.m5,  I.m6,  I.m7,  I.m8,  I.m9,  I.m10, I.m11];
export const DINING_IMAGES  = [I.m2, I.m3,  I.m12, I.m13, I.m14, I.m15, I.m16, I.m17];
export const BEDROOM_IMAGES = [I.s2, I.s3,  I.s4,  I.s5,  I.s6,  I.s7,  I.s8,  I.s9];
export const ACCENT_IMAGES  = [I.m18,I.m19, I.m20, I.m22, I.m23, I.m24, I.m25, I.s10];

// ── Gallery — all images, Mar25 first then Sep25 ─────────────────────────────
export const MAR25_IMAGES = [
  I.m1,  I.m2,  I.m3,  I.m4,  I.m5,  I.m6,  I.m7,  I.m8,  I.m9,  I.m10,
  I.m11, I.m12, I.m13, I.m14, I.m15, I.m16, I.m17, I.m18, I.m19, I.m20,
  I.m21, I.m22, I.m23, I.m24, I.m25, I.m26, I.m27, I.m28, I.m29, I.m30,
  I.m31, I.m32, I.m33, I.m34, I.m35, I.m36, I.m37, I.m38, I.m39,
];
export const SEP25_IMAGES = [
  I.s2,  I.s3,  I.s4,  I.s5,  I.s6,  I.s7,  I.s8,  I.s9,  I.s10, I.s11,
  I.s12, I.s13, I.s14, I.s15, I.s16, I.s17, I.s19, I.s20, I.s21, I.s22,
  I.s23, I.s24, I.s25, I.s26, I.s27, I.s28, I.s29, I.s30, I.s31, I.s32,
  I.s33, I.s34, I.s35, I.s36, I.s37, I.s38, I.s39, I.s40, I.s41, I.s42,
  I.s43, I.s44, I.s45, I.s48, I.s49, I.s50, I.s51, I.o1,  I.o2,
];
export const ALL_IMAGES = [...MAR25_IMAGES, ...SEP25_IMAGES];
