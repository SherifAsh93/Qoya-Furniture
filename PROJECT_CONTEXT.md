# Project Overview

**QOYA Furniture** is a premium lead-generation and brand showcase website for an Egyptian furniture company specialising in neo-classical European-style furniture. The site is NOT an e-commerce platform — no cart, checkout, or payments. The primary goal is to generate leads, build brand trust, showcase collections, and drive visitors to contact the company or visit one of the two Cairo showrooms.

- **Live URL:** https://qoya-furniture.vercel.app
- **GitHub:** https://github.com/SherifAsh93/Qoya-Furniture
- **Local path:** `/home/sherif/sites/Qoya Furniture` (note the space)
- **Status:** LIVE, active, maintenance mode

---

## Features

- Full-screen hero image slider on the homepage
- Four furniture collection showcases (Living Room, Bedroom, Dining Room, Accent Pieces) — each with a full-screen cover + curated image grid
- About page with company philosophy and three pillars
- Gallery page with 80+ professional product images across two photo shoots (Mar 2025, Sep/Oct 2025), with tap-to-fullscreen lightbox
- Stores page with embedded Google Maps iframes, opening hours, and address cards for two Cairo showrooms
- Contact page with: inquiry form, WhatsApp deep link, phone, email, social media, and store maps
- Privacy Policy page
- Scroll-reveal animations (Intersection Observer via `RevealObserver` component)
- Image hover zoom effects via CSS class `img-zoom`
- Floating WhatsApp button on all pages
- Responsive navigation: split desktop nav (logo centered), full-screen mobile overlay
- All inquiries stored in Neon PostgreSQL via Prisma
- Fully static build (Next.js static prerendering, no dynamic routes)
- SEO metadata on every page

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15.3.4 (App Router) |
| Language | TypeScript 5.7 |
| Styling | Tailwind CSS v4 + `@tailwindcss/postcss` |
| Fonts | Cormorant Garamond (display), DM Sans (body) via `next/font/google` |
| Animations | Framer Motion 12, CSS transitions, custom scroll-reveal |
| Icons | Lucide React 0.475 |
| Validation | Zod 3.24 |
| ORM | Prisma 6.9 |
| Database | Neon PostgreSQL (serverless, pooled connection) |
| Deployment | Vercel (auto-deploy on push to main) |
| Package manager | npm |

---

## Folder Structure

```
/home/sherif/sites/Qoya Furniture/
├── prisma/
│   └── schema.prisma          # Single model: Inquiry
├── public/
│   ├── logo.png               # Official QOYA logo (light background variant)
│   ├── logo.jpg               # Logo alternate
│   └── images/
│       ├── mar25/             # March 2025 photo shoot (mar25-1.jpg → mar25-39.jpg)
│       └── sep25/             # Sep/Oct 2025 photo shoot (sep25-*.jpg, oct25-*.jpg)
├── scripts/
│   └── download-images.sh     # Helper to download images from Google Drive
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout: fonts, Navbar, Footer, WhatsApp, RevealObserver
│   │   ├── page.tsx           # Home page
│   │   ├── about/page.tsx
│   │   ├── collections/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── stores/page.tsx
│   │   ├── actions.ts         # Server Action: submitInquiry (Zod validation + Prisma insert)
│   │   └── globals.css        # Tailwind base + custom classes (img-zoom, reveal, font-display)
│   ├── components/
│   │   ├── Navbar.tsx         # Fixed dark header; split desktop nav; full-screen mobile overlay
│   │   ├── Footer.tsx         # 4-column: brand, navigation, showrooms, contact
│   │   ├── ContactForm.tsx    # useActionState form wired to submitInquiry server action
│   │   ├── GalleryGrid.tsx    # Client component; lightbox/masonry grid
│   │   ├── HeroSlider.tsx     # Client component; homepage hero image carousel
│   │   ├── RevealObserver.tsx # Client component; IntersectionObserver scroll-reveal
│   │   └── WhatsAppButton.tsx # Floating WhatsApp CTA button (fixed, bottom-right)
│   └── lib/
│       ├── data.ts            # SITE config, STORES, COLLECTIONS, ABOUT_POINTS (update before launch)
│       ├── images.ts          # All image paths: I.{key}, curated category arrays, ALL_IMAGES
│       └── prisma.ts          # PrismaClient singleton (globalThis pattern)
├── AI_PROJECT_CONTEXT.md      # Original project brief (do not delete)
├── PROJECT_CONTEXT.md         # This file
├── next.config.ts             # Image remote patterns: drive.google.com, lh3.googleusercontent.com
├── package.json
└── tsconfig.json
```

---

## Database

**Provider:** Neon PostgreSQL (serverless, us-east-1)
**ORM:** Prisma 6.9 with `prisma-client-js`

### Schema

```prisma
model Inquiry {
  id        String   @id @default(cuid())
  name      String
  phone     String
  email     String?  // optional
  interest  String?  // optional: living | bedroom | dining | accent | full | other
  message   String
  createdAt DateTime @default(now())
}
```

All contact form submissions are stored as `Inquiry` records. No admin dashboard exists — records must be viewed directly in the Neon console or via Prisma Studio (`npx prisma studio`).

---

## Environment Variables

Required in `.env.local` (and set on Vercel):

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon pooled connection string (used by Prisma at runtime) |
| `DIRECT_URL` | Neon direct connection string (used by Prisma for migrations) |

No other environment variables are required. No third-party API keys.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Pull env vars (if using Vercel CLI)
vercel env pull .env.local

# 3. Generate Prisma client
npx prisma generate

# 4. Start dev server
npm run dev
# → http://localhost:3000

# 5. View DB records
npx prisma studio
```

### Notes
- The `postinstall` script runs `prisma generate` automatically after `npm install`
- Images are stored locally in `public/images/` — no CDN dependency
- The build is fully static (all pages prerendered) except the contact form, which uses a Server Action

---

## Deployment

**Platform:** Vercel (free tier, auto-deploy)
**Trigger:** Push to `main` branch → automatic Vercel deployment
**Build command:** `npm run build` (Vercel default)
**Output:** Static site, 10 routes prerendered

### Deploy manually

```bash
# Preview deployment
vercel

# Production deployment
vercel --prod
```

### Post-deploy checklist
- Verify contact form submits and stores to Neon
- Verify WhatsApp button links correctly
- Verify Google Maps iframes load on Stores and Contact pages
- Check mobile nav opens/closes cleanly

---

## Current Status

- **Build:** Passing (0 errors, 0 warnings) as of July 2026
- **Live site:** https://qoya-furniture.vercel.app — ONLINE
- **Git:** On `main`, 7 commits ahead of `origin/main` (pending push)
- **Inquiries:** Contact form active, storing to Neon DB
- **Images:** 88 local images across two photo shoots (Mar25 + Sep25/Oct25)
- **Admin:** No dashboard — DB access via Neon console or Prisma Studio only

---

## Known Issues

- No admin dashboard to view inquiries — must use Neon console or Prisma Studio
- Social media links in `src/lib/data.ts` are placeholder URLs (marked `// TODO: update`)
- Phone numbers and email in `src/lib/data.ts` are marked `// TODO: update` — verify they are correct with the client
- Mobile nav Instagram/Facebook links are hardcoded `href="#"` (Navbar.tsx bottom strip) — not pulling from SITE config
- No error monitoring (no Sentry or similar)
- No analytics (no GA or Vercel Analytics configured)
- No sitemap.xml or robots.txt generated

---

## Future Improvements

- Add admin dashboard to view/manage inquiries (simple password-protected `/admin` route)
- Wire Navbar mobile social links to SITE config (currently `href="#"`)
- Add `sitemap.xml` and `robots.txt` via Next.js App Router conventions
- Add Vercel Analytics or Google Analytics for visitor tracking
- Add email notification on new inquiry (Resend or Nodemailer)
- Add WhatsApp notification on new inquiry (Twilio or Meta API)
- Consider adding a "Request a Catalogue" feature (PDF download)
- Image optimisation: switch from `<img>` to Next.js `<Image>` where possible for LCP improvements

---

## Reusable Assets

The following components and patterns can be lifted directly into other projects:

| Asset | Location | Notes |
|---|---|---|
| ContactForm (Server Action + useActionState) | `src/components/ContactForm.tsx` + `src/app/actions.ts` | Zod validation, Prisma insert, success/error states |
| Scroll-reveal observer | `src/components/RevealObserver.tsx` | Pure CSS + IntersectionObserver, no deps |
| Floating WhatsApp button | `src/components/WhatsAppButton.tsx` | Drop-in for any Arabic/Egyptian site |
| Full-screen mobile nav overlay | `src/components/Navbar.tsx` | Premium dark overlay pattern |
| Image gallery with lightbox | `src/components/GalleryGrid.tsx` | Client component, no external lib needed |
| Hero image slider | `src/components/HeroSlider.tsx` | Framer Motion based |
| Prisma singleton | `src/lib/prisma.ts` | Standard globalThis pattern for Next.js |
| Content data file pattern | `src/lib/data.ts` | All site content in one file — easy to hand to client for updates |
| Image manifest pattern | `src/lib/images.ts` | All image paths in one typed object |

---

## Lessons Learned

- Separating all site content (SITE, STORES, COLLECTIONS) into `src/lib/data.ts` made it trivial to hand off to the client for updates without touching any component code
- Using local images in `public/` rather than Google Drive URLs ensures the site is not dependent on external CDN availability and avoids CORS/auth issues with Drive
- The `postinstall` hook running `prisma generate` prevents broken deployments due to missing Prisma client
- Tailwind v4 with `@tailwindcss/postcss` (not the v3 `tailwind.config.js`) — no config file needed
- `useActionState` (React 19 / Next.js 15) replaces `useFormState` — use it for all form Server Actions going forward
- The static prerender works because no routes use `generateStaticParams` or dynamic data at build time; the contact form uses a Server Action that runs at request time

---

## WebistryDev Metadata

- **Category:** Ecommerce / Lead Generation / Furniture Showcase
- **Complexity:** Medium
- **Template Candidate:** Yes — the lead-gen + showcase pattern is reusable for any premium retail brand
- **Priority:** Active / Maintenance
- **Reusable Modules:**
  - Contact form with Server Action + Zod + Prisma
  - Scroll-reveal animation system
  - Full-screen mobile nav overlay
  - Floating WhatsApp CTA
  - Hero slider (Framer Motion)
  - Gallery grid with lightbox
  - Content data file pattern (zero-config client updates)
- **Similar Projects:** zahrtelkhlig (ecommerce + contact), Montelle-Couture (luxury brand + contact form)
- **Client:** QOYA Furniture (Cairo, Egypt)
- **Design inspiration:** alyarafa.com (neo-classical luxury aesthetic)
