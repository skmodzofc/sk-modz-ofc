# PNCPANEL — Premium Key Reseller Shop

A complete licence-key reseller storefront built with Next.js: product catalogue with plan-based pricing, wallet + gateway checkout, instant key delivery (own stock or PSP server), tutorials, key reset, and a full admin panel.

## Quick start

```bash
npm install
cp .env.example .env      # set a long random JWT_SECRET
npx prisma db push
node prisma/seed.mjs
npm run build
npm start                 # http://localhost:3000
```

Admin panel: `/admin` — first login `admin@pncpanel.local` / `admin12345` (change it right away).

Full instructions (hosting, SkyPayBD gateway, PSP server setup, daily operations) are in **GUIDE_BANGLA.md**.

## Stack

- Next.js (App Router) + Tailwind CSS
- Prisma + SQLite (single-file database, no DB server needed)
- JWT cookie sessions, bcrypt password hashing
