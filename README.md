# Khalid Attallah Al Osaimi Est. — Corporate Website

The final, deploy-ready bilingual (English + Arabic, full RTL) company-profile site for
**Khalid Attallah Al Osaimi Est. for Trading & Construction** — a Saudi group operating
across three divisions: Medical Equipment & Supplies, Perfumes & Cosmetics, and
Construction & Waterproofing.

Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS · next-intl ·
framer-motion**. Theme: **"Dark Luxe"** — near-black navy (`#060a18` / `#0b1124`) with
glowing gold accents (`#dfbb5e`), elegant serif display type, content-rich layouts.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

> If port 3000 is busy: PowerShell `$env:PORT='3100'; npm run dev`.

`/` redirects to `/en`. Locale is always prefixed (`/en/...`, `/ar/...`).

## Pages

```
/{locale}                       Home (long-scroll: hero, stats, divisions,
                                 why-us, process, certifications + Vision 2030,
                                 projects preview, testimonials, CTA)
/{locale}/services/medical      Medical Equipment & Supplies (deep)
/{locale}/services/perfumes     Perfumes & Cosmetic Development (deep)
/{locale}/services/construction Construction, Design & Waterproofing (deep)
/{locale}/about                 About — story, mission/vision, values, leadership
/{locale}/projects              Projects portfolio (filterable by division)
/{locale}/contact               Contact — form + map/store-locator + WhatsApp
```

Every page: floating live-chat + WhatsApp widget, scroll animations, per-page localized
SEO metadata, one `<h1>`, semantic landmarks.

## Internationalization

- **next-intl**, locale-prefixed routing (`localePrefix: 'always'`).
- Copy in `messages/` — base UI in `en.json` / `ar.json`; the rich site content in
  `v4.en.json` / `v4.ar.json` (merged at load in `i18n/request.ts`). Arabic is formal MSA.
- `<html lang dir>` set per locale; layouts use Tailwind **logical properties**
  (`ps/pe/ms/me/start/end`) so RTL mirrors layout, not just text.
- Visible **EN / AR** switcher in the navbar (preserves the current path).

## Structure

```
app/[locale]/         layout (chrome + fonts) + the 7 routes
app/api/contact/      placeholder inquiry endpoint (logs to server console)
components/site/      all UI: Navbar, Footer, ChatWidget, Hero, ServicePage,
                      ContactForm, ProjectsGrid, home/*, service/*, primitives
i18n/                 routing, request config, navigation helpers
lib/                  config (WhatsApp/map/contact), divisions, contactForm (Zod)
messages/             en.json, ar.json, v4.en.json, v4.ar.json
```

## Placeholders to confirm with the client before launch

These read as production copy but are not yet verified facts:
- **Founding year / stats** — `messages/v4.*.json` → `v4.brand.foundedYear`, `v4.stats.*`,
  `v4.stats.sinceLabel` (currently "1998 / 25+ / 500+ / 20+").
- **Projects** (`v4.projects.items[]`), **testimonials** (`v4.testimonials.items[]`),
  **certifications** (`v4.certifications.items[]`) — representative placeholders.
- **WhatsApp number, phone, email** — `lib/config.ts`.
- **Map pin / branch address** — `MAP_EMBED_SRC` in `lib/config.ts` + `v4.contact.branches`.

The contact form validates in both languages and posts to `/api/contact` (logs only — no
email/CRM yet). Domain: **khalid-alosaimi.trade**. Deploy as a single Vercel project.
