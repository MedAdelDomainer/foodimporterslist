# FoodImportersList.com

Astro static site deployed to GitHub Pages (GitHub Actions).

## Edit quickly
- **Affiliate links, promo coupon banner, prices, stats:** `src/data/site.ts`
  (set `PROMO.enabled: true` and the code to show a coupon banner everywhere)
- **Category pages (19):** `src/data/categories.ts`
- **Country pages (24):** `src/data/countries.ts`
- **Product pages (25):** `src/data/products.ts`
- **Category × country pages (36):** `src/data/combos.ts`
- **Trade fairs 2027:** `src/data/fairs.ts`
- **Google Analytics:** set `ga4` in `src/data/site.ts` (affiliate clicks are tracked as `affiliate_click` events)
- **Add a guide:** create a new `.md` file in `src/content/blog/` (copy an existing one, change title/description/dates). It appears automatically in the blog, sitemap and llms.txt.

Every push to `main` rebuilds and redeploys the site automatically.
