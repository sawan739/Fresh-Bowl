# Sawan Fresh Bowl

Single-page storefront for weekend fruit-bowl orders. Customers build an order and it is sent to the business on WhatsApp (no backend or database).

## Configuration

Copy `.env.example` to `.env.local` (or set these in your host's dashboard) **before building**, because `NEXT_PUBLIC_*` values are baked in at build time:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Number that receives orders, international format, digits only (e.g. `918120058863`) |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, for canonical URL, sitemap and Open Graph tags |

Menu, prices, delivery slots and hours live in [`lib/site.ts`](lib/site.ts).

## Nutrition

Each menu item has a `recipe` (uncooked grams per serving) in `lib/site.ts`. Calories, protein, carbs, fat and fibre are calculated from it using the per-100 g values in [`lib/nutrition.ts`](lib/nutrition.ts). Change the grams to match your real portions and the website updates.

## Menu photos

Put one photo per dish in `public/menu/`, then add `image: "/menu/<file>"` to that item in `lib/site.ts`. Items without a photo show their emoji.

- Landscape (wider than tall), at least 2000px wide; 3840px for full 4K sharpness.
- JPG or PNG. Next.js converts them to AVIF/WebP and serves the right size for each screen, up to 3840px.
- Suggested names: `regular.jpg`, `premium.jpg`, `chaat.jpg`, `protein-oats.jpg`, `pb-banana-sandwich.jpg`, `sprouts.jpg`, `egg-bhurji.jpg`, `soya-chunks.jpg`, `paneer-capsicum.jpg`, `black-chickpea.jpg`

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```
