# Suman | Portfolio

A single-page, luxury editorial dark portfolio built with Next.js (App Router), Tailwind CSS v4, Framer Motion, and Supabase.

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4**: design tokens defined in [`src/app/globals.css`](src/app/globals.css) via `@theme` (Tailwind v4's CSS-first config; no `tailwind.config.js` needed)
- **Framer Motion**: animation primitives in [`src/lib/motion.ts`](src/lib/motion.ts)
- **lucide-react**: icons
- **next/font**: self-hosted Space Grotesk (display) + Inter (body)
- **react-hook-form + zod**: contact form validation
- **Supabase**: contact form storage

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build         # production build
npm run lint           # ESLint
npm run format          # Prettier: write
npm run format:check     # Prettier: check only
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in your Supabase project's values:

```bash
cp .env.example .env.local
```

| Variable                               | Where to find it                  | Notes                                                                              |
| -------------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Supabase → Project Settings → API | Safe to expose to the client                                                       |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase → Project Settings → API | Safe to expose to the client. Used by both the browser and server Supabase clients |

The dev server will run without these set, but submitting the contact form will return a graceful error until they're configured.

## Supabase setup

This app has no authentication — every visitor submits the contact form as the Postgres `anon` role, so there's no service-role/secret key anywhere in the app.

1. Create a Supabase project.
2. Run the SQL in [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL editor:

```sql
create extension if not exists pgcrypto;

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  service text not null,
  details text not null,
  created_at timestamptz not null default now()
);

alter table public.contacts enable row level security;

create policy "Anyone can submit a valid contact inquiry"
  on public.contacts
  for insert
  to anon
  with check (
    char_length(name) between 2 and 100
    and char_length(email) between 3 and 320
    and position('@' in email) > 1
    and (phone is null or char_length(phone) <= 30)
    and char_length(service) between 1 and 200
    and char_length(details) between 20 and 2000
  );

grant insert on public.contacts to anon;
```

Row Level Security is enabled with a single **INSERT-only** policy for the `anon` role, gated by sanity checks that mirror the app's zod validation (so a raw API call can't bypass the client-side rules either). There's no SELECT, UPDATE, or DELETE policy for anyone, so submissions are write-only from the outside — nobody can read or tamper with other people's inquiries through the API, even with the publishable key. Read the data from the Supabase dashboard's Table Editor instead.

3. Copy your project URL and publishable key into `.env.local` as described above.

## Design decisions worth knowing about

- **Accent color:** gold (`#C9A24B`), not electric blue. It reads as more premium and editorial against the charcoal base.
- **Tailwind v4 CSS-first config:** `create-next-app` scaffolded Tailwind v4, which configures design tokens via `@theme` in `globals.css` instead of a `tailwind.config.js`. This is the current recommended approach and still satisfies "no hardcoded hex in components," since every component references `bg-*`, `text-*`, `border-*` token utilities.
- **Hero portrait:** an original abstract line-art "portrait mark" ([`src/components/ui/PortraitMark.tsx`](src/components/ui/PortraitMark.tsx)) rather than a placeholder photo. This avoids an awkward stock-photo placeholder and is easy to keep or swap for a real photo later.
- **Portfolio thumbnails:** bespoke abstract SVG art per category in [`public/portfolio/`](public/portfolio), rendered through `next/image` (`images.dangerouslyAllowSVG` enabled in `next.config.ts` since these are trusted local assets).
- **Social icons:** lucide-react doesn't ship brand logos (LinkedIn/GitHub/etc. were removed from the icon set), so social links use letter-mark badges ("in", "gh", "be", "x") instead, consistent with the testimonial avatar style.
- **OG image:** generated dynamically via `src/app/opengraph-image.tsx` (Next's `ImageResponse`) rather than a static file, so social previews always match the brand system.

## Placeholders to replace before launch

- `src/lib/data/social.ts`: `SOCIAL_LINKS` hrefs (currently `[PLACEHOLDER]`) and `CONTACT_INFO` (email/phone/location)
- `public/portfolio/*.svg` and the case studies in `src/lib/data/portfolio.ts`: swap in real project photography and copy
- `src/app/favicon.ico`: currently the default Next.js favicon
- `src/lib/site.ts`: `SITE_URL`, once you have a real domain (also update the `metadataBase`-dependent OG/Twitter previews)
- `src/lib/data/testimonials.ts`: seeded testimonials

## Project structure

```
src/
  app/            # routes, layout, metadata, sitemap/robots, OG image
  components/
    layout/       # Nav, Footer
    sections/     # Hero, About, Services, Portfolio, Testimonials, Contact
    ui/           # Button, Card, Tag, Modal, SectionHeading, Container, ...
  lib/
    actions/      # contact form Server Action
    data/         # seed content (services, portfolio, testimonials, nav, social)
    hooks/        # useActiveSection
    supabase/     # browser + server Supabase clients (@supabase/ssr)
    validation/   # zod schemas
    motion.ts     # shared Framer Motion variants
    site.ts       # SITE_URL constant
supabase/
  schema.sql      # contacts table + RLS
```
