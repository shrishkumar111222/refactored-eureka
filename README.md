# Utsav — Festive Gift Store (Design Variant Type 1)

A production-ready marketing + catalogue site for a local Indian gift/hamper/flower shop,
built with Next.js (App Router), TypeScript and Tailwind CSS. Every CTA on the site resolves
to a real `wa.me` WhatsApp deep link or a `tel:` call — there is no cart, no checkout, and no
invented business facts.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build && npm run start` runs the production build.

## Re-skinning for a different shop

**Everything business-specific lives in [`config/business.ts`](./config/business.ts).**
Change the name, tagline, address, phone number, email, Maps links, hours, and category list
there and the whole site — header, footer, hero copy, JSON-LD schema, FAQ answers, sitemap —
updates automatically. No other file should ever contain a hard-coded business detail; if you
find one, that's a bug.

Key fields to review before going live:

| Field | Where it's used |
|---|---|
| `name`, `tagline`, `devanagariName` | Header, hero, footer, page titles |
| `address`, `city`, `state` | Hero, footer, `/contact`, `/visit`, JSON-LD |
| `phoneE164`, `phoneDisplay` | Every Call/WhatsApp button (`lib/whatsapp.ts`) |
| `mapsUrl`, `mapsEmbedUrl` | "Get Directions" buttons, embedded map on `/` |
| `rating` | Hero trust strip — leave `null` until you have real review data |
| `hours` | Header trust line, footer, FAQ, `/contact` |
| `socials` | Footer — only list channels the business actually confirms |
| `offersDelivery`, `offersSameDayFlowers`, `offersStorePickup` | Toggle honest copy in the FAQ and flowers section |
| `categoryList` | Hero headline |

## Catalogue data

`data/categories.ts`, `data/occasions.ts` and `data/products.ts` hold the sample catalogue.
UI code never imports these directly — it goes through the single accessor module
[`data/index.ts`](./data/index.ts), so swapping in a real CMS or API later only means
reimplementing the functions in that one file.

Each `Product` has optional `price`, `sku` and `stock` fields, present so a real catalogue can
populate them later — the UI never renders them today, on purpose (see "Content rules" below).

## Replacing images

There is no real product or shop photography in this build (none was supplied). Every image
slot renders `<PlaceholderImage />` (`components/PlaceholderImage.tsx`), which layers a
palette-tinted SVG background from `public/images/placeholders/*.svg` under a large emoji icon.

To swap in real photos:
1. Add photos to `public/images/products/` (or wherever you like).
2. Give each item in `data/products.ts` / `data/categories.ts` an `imageSrc` field (add it to
   the type) and branch `PlaceholderImage` (or a new `ProductImage` wrapper) to use
   `next/image` with that `src` when present, falling back to the placeholder otherwise.

## Facts to collect from the client before launch

- [ ] Legal business name and tagline
- [ ] Full street address, city, state
- [ ] WhatsApp number and phone number (E.164 format)
- [ ] Email address
- [ ] Google Maps share link and embed URL
- [ ] Google rating + review count (or confirmation there is none to show)
- [ ] Store hours (all days)
- [ ] Whether delivery is offered, and its rough coverage
- [ ] Whether same-day flower delivery is offered
- [ ] Real product/category photography
- [ ] Real product names, descriptions, and (optionally) prices
- [ ] Social media links actually maintained by the business
- [ ] Production domain (used in `metadataBase`, `sitemap.ts`, `robots.ts`)
- [ ] Legal review of `/privacy`

Every one of these is marked `{{TODO: confirm with client}}` in `config/business.ts` or called
out inline where it's used.

## Content rules this build follows

- No fake testimonials, reviews, prices, discounts, delivery timelines, or stock counts.
- No invented claims ("since 1985", "10,000+ customers", etc).
- No dead buttons — every CTA opens WhatsApp, dials a number, opens the map, or navigates to a
  real page. The corporate and contact forms don't post to a backend; they compose a WhatsApp
  message from what you typed and open `wa.me` with it.
- No fake checkout or payment badges.

## Project structure

```
app/                  Routes (App Router): home, /category/[slug], /contact, /privacy, 404
components/           UI components, one concern each, none over ~150 lines
config/business.ts    The single source of truth for business facts
data/                 Typed catalogue data + the one accessor module (data/index.ts)
lib/                  buildWhatsAppLink/useWhatsApp helper, small utils
public/images/        Placeholder SVG art (swap for real photography)
```

## Known follow-ups

- `next` is pinned to the latest `14.2.x` patch rather than `15`/`16` to avoid an App Router
  breaking-change migration in this build; `npm audit` will still flag a few Next.js advisories
  whose vulnerable-version ranges are very broad (middleware/proxy/Server Actions edge cases)
  and don't apply to this static, form-only site, but re-check before a production deploy.
- Search in the header does simple client-side name matching over the sample catalogue; wire
  it to a real search index if the catalogue grows large.
