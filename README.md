# QOYA Furniture

Premium furniture showcase and lead-generation website for QOYA Furniture, Cairo.

**Live:** https://qoya-furniture.vercel.app

## Stack

- Next.js 15 (App Router, TypeScript)
- Tailwind CSS v4
- Prisma + Neon PostgreSQL
- Framer Motion
- Vercel deployment

## Pages

- `/` — Home (hero slider, collection previews, about snippet, store cards, CTA)
- `/collections` — Full collection browser (Living, Bedroom, Dining, Accent)
- `/gallery` — 80+ image gallery with lightbox
- `/about` — Brand story and philosophy
- `/stores` — Two Cairo showrooms with embedded maps and hours
- `/contact` — Inquiry form + WhatsApp + phone + email + store maps
- `/privacy` — Privacy policy

## Local Development

```bash
npm install
# add .env.local with DATABASE_URL and DIRECT_URL (Neon)
npm run dev
```

## Environment Variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon pooled connection (Prisma runtime) |
| `DIRECT_URL` | Neon direct connection (Prisma migrations) |

## Deploy

Push to `main` → Vercel auto-deploys.

---

See `PROJECT_CONTEXT.md` for full architecture, component docs, and reusable modules.
