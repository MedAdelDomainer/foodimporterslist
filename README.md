# FoodImportersList.com

Astro static site deployed to GitHub Pages (GitHub Actions).

## Edit quickly
- **Affiliate links, promo coupon banner, prices, stats:** `src/data/site.ts`
  (set `PROMO.enabled: true` and the code to show a coupon banner everywhere)
- **Category pages (19):** `src/data/categories.ts`
- **Country pages:** `src/data/countries.ts`
- **Add a guide:** create a new `.md` file in `src/content/blog/` (copy an existing one, change title/description/dates). It appears automatically in the blog, sitemap and llms.txt.

Every push to `main` rebuilds and redeploys the site automatically.
