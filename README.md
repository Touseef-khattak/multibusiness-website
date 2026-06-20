# Khalid Attallah Al Osaimi Est. — Multi-Variant Corporate Website

A single Next.js (App Router) app containing **three distinct design variants** of a
6-page bilingual (English + Arabic, full RTL) B2B company-profile site, so all three
can be previewed/demoed from one deployment.

## Run

```bash
npm install
npm run dev        # http://localhost:3000  (uses PORT if set, e.g. PORT=3100 npm run dev)
```

Open **`/`** — the internal variant switcher — and jump into any variant. The switcher
is for demo only and is not part of the client-facing site.

> **Start here:** the **Flagship (`/en/v4`, `/ar/v4`)** is the recommended, deploy-ready
> build — content-rich "Obsidian + Champagne", modeled on the client's three reference
> sites (UFP MedTech, Huda waterproofing, Dehnee perfumes). V1–V3 are earlier concept
> directions kept for comparison.

> Note: if port 3000 is busy, start with `PORT=3100 npm run dev` (PowerShell:
> `$env:PORT='3100'; npm run dev`).

## Routes

Locale is always prefixed (`/en/...`, `/ar/...`); `/` redirects to `/en`.

```
/en  /ar                              → variant switcher (internal)
/en/v1   /en/v2   /en/v3              → Home (and /ar equivalents)
/{locale}/{v1|v2|v3}/about
/{locale}/{v1|v2|v3}/contact
/{locale}/{v1|v2|v3}/services/medical
/{locale}/{v1|v2|v3}/services/perfumes
/{locale}/{v1|v2|v3}/services/construction
```

## The three variants

| | Concept | Palette | Type | Hero | 3-Divisions UX | Nav |
|---|---|---|---|---|---|---|
| **V1** | Editorial Heritage | Navy-dominant, gold accent | Playfair + Inter / Noto Naskh | Full-bleed | Alternating stacked sections | Top bar + dropdown |
| **V2** | Modern Corporate | Ivory + gold-forward | Space Grotesk + Inter / Tajawal | Split-screen | Interactive tabs | Top bar + mega-menu |
| **V3** | Dark Luxe / Spotlight | Near-black navy + gold glow | Sora + Inter / Cairo | Minimal spotlight | Vertical accordion | Glass-blur top nav |

Each variant has its own Navbar, Footer, Hero, ServiceCard/ServicePage, ContactForm and
icon set under `components/v{1,2,3}/` — no shared visual components.

## Internationalization

- **next-intl** with locale-prefixed routing (`localePrefix: 'always'`).
- Copy lives in `messages/en.json` and `messages/ar.json` (formal MSA Arabic).
- `<html lang dir>` is set per locale; layouts use Tailwind **logical properties**
  (`ps/pe/ms/me/start/end`, `text-start/end`) so RTL mirrors layout, not just text.
- Visible **EN / AR** switcher in every variant's navbar (preserves the current path).

## Shared (non-visual) code

- `i18n/` — routing, request config, navigation helpers
- `lib/contactForm.ts` — Zod validation (bilingual messages injected per locale)
- `lib/divisions.ts` — generic division metadata
- `lib/config.ts` — WhatsApp number, map embed, contact details (**placeholders**)
- `app/api/contact/route.ts` — placeholder inquiry endpoint (logs to server console)

## Flagship (v4) — what's inside

Long-scroll Home (hero with the 3 divisions in-view → animated stats band → divisions
showcase → why-us → process → certifications + Vision 2030 → projects preview →
testimonials → CTA), three **deep** service pages (capability grids, segments, systems &
applications, process, stats, related projects), an **About** page (story, mission/vision,
values, leadership), a filterable **Projects/portfolio** page, and a **Contact** page with
form + map/store-locator + WhatsApp. Plus a floating **live-chat + WhatsApp** widget on
every page, scroll animations (framer-motion), and per-division accent colors.

### Placeholder content in v4 to confirm with the client
These read as deploy-ready but are not yet verified facts — update before go-live:
- **Founding year / stats** — `messages/v4.en.json` & `messages/v4.ar.json` →
  `v4.brand.foundedYear`, `v4.stats.*`, `v4.stats.sinceLabel` (currently "1998 / 25+ /
  500+ / 20+"). _You said you'll supply the real founding year — change `foundedYear` and
  the matching `sinceLabel`/stat._
- **Projects** — `v4.projects.items[]` are representative placeholders (titles, cities,
  years). Swap for real case studies.
- **Testimonials** — `v4.testimonials.items[]` are anonymized placeholders.
- **Certifications** — `v4.certifications.items[]` list common ISO/SFDA/SBC standards;
  keep only those actually held.
- **Branches / map** — `v4.contact.branches[]` + `MAP_EMBED_SRC` (Riyadh placeholder).

## Placeholders to replace before launch

- **WhatsApp number** and **contact phone/email** — `lib/config.ts`
- **Map pin / address** — `MAP_EMBED_SRC` in `lib/config.ts` (currently a generic
  Saudi Arabia map)
- Imagery is on-brand inline SVG (no real product photography), per brief.

## Deploy

Deploy as a single Vercel project (no env vars required). One URL serves all three
variants in both languages.
