// ─────────────────────────────────────────────────────────────────────────────
// SITE-WIDE CONTENT — update these values before launch
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  name:      "QOYA",
  tagline:   "Crafted for the Refined Home",
  subline:   "Neo-classical furniture for those who appreciate the art of living well.",
  email:     "info@qoyafurniture.com",       // TODO: update
  phone:     "+20 100 000 0000",             // TODO: update
  whatsapp:  "+201000000000",               // TODO: update (no spaces/dashes)
  instagram: "https://instagram.com/qoyafurniture",  // TODO: update
  facebook:  "https://facebook.com/qoyafurniture",   // TODO: update
};

export const STORES = [
  {
    id:      "branch-1",
    name:    "QOYA Furniture",
    area:    "Nasr City, Cairo",
    address: "Nasr City, Cairo Governorate",  // TODO: add full address
    phone:   "+20 100 000 0000",              // TODO: update
    hours:   [
      { days: "Sat – Thu", time: "10:00 AM – 10:00 PM" },
      { days: "Friday",    time: "12:00 PM – 10:00 PM" },
    ],
    lat: 30.0644915,
    lng: 31.3444655,
    mapEmbed: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.5!2d31.3444655!3d30.0644915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583f45e824e7ad%3A0xfc37dae06f8508f2!2sQOYA%20Furniture!5e0!3m2!1sen!2seg!4v1`,
    mapsLink: "https://www.google.com/maps/place/QOYA+Furniture/@30.0644915,31.3444655,16z",
  },
  {
    id:      "branch-2",
    name:    "QOYA Furniture — Axis Mall",
    area:    "New Cairo",
    address: "Axis Mall, New Cairo",          // TODO: add full address
    phone:   "+20 100 000 0000",              // TODO: update
    hours:   [
      { days: "Sat – Thu", time: "10:00 AM – 11:00 PM" },
      { days: "Friday",    time: "12:00 PM – 11:00 PM" },
    ],
    lat: 30.0808125,
    lng: 31.4336875,
    mapEmbed: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.5!2d31.4336875!3d30.0808125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1458178b2cb6041d%3A0x60a46f06e4e30b99!2sQOYA%20Furniture%20Axis%20Mall!5e0!3m2!1sen!2seg!4v1`,
    mapsLink: "https://www.google.com/maps/place/QOYA+Furniture+Axis+Mall/@30.0808125,31.4336875,17z",
  },
];

export const COLLECTIONS = [
  {
    slug:  "living",
    label: "Living Room",
    desc:  "Curved silhouettes and classical craftsmanship for your most cherished spaces.",
  },
  {
    slug:  "bedroom",
    label: "Bedroom",
    desc:  "Serene retreats designed with hand-carved frames and luxurious upholstery.",
  },
  {
    slug:  "dining",
    label: "Dining Room",
    desc:  "Marble surfaces, ornate carvings, and textured chairs that elevate every meal.",
  },
  {
    slug:  "accent",
    label: "Accent Pieces",
    desc:  "Mirrors, sideboards, and display cabinets — the finishing touches of refinement.",
  },
];

export const ABOUT_POINTS = [
  {
    title: "Master Craftsmanship",
    body:  "Every QOYA piece is shaped by artisans who have inherited classical woodworking traditions, blending hand-carved detail with contemporary elegance.",
  },
  {
    title: "Timeless Aesthetics",
    body:  "Inspired by neo-classical French and Italian design, our collections balance ornate beauty with the restraint of modern living.",
  },
  {
    title: "Bespoke Quality",
    body:  "Each piece is finished to the highest standard, with premium upholstery fabrics, natural marble tops, and brushed brass hardware.",
  },
];
