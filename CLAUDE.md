# Samisa Studios site — instructions for Claude

Brand site at https://samisastudios.github.io: printable products + the Barakah Beads app pages.
Astro (static, no client JS), plain CSS. Deployed by `.github/workflows/deploy.yml` on push to `main`.

## Commands

```bash
npm install
npm run dev        # localhost:4321
npm run build      # astro check + build → dist/
npm run preview
```

## Rules

- Never mention how products are made or any internal tool/repo. Show finished products only.
- No prices anywhere (pages, alt text, meta). Free products say "Free".
- Never write "AI", "AI-generated", "handmade", "hand-drawn". Buyer copy in US English, soft tone.
- Halal gate: no people, animals or faces in any picture or pattern. No stars or arches (owner 2026-12-11).
- Look (owner-approved 2026-12-11): burgundy bands + gold, Marcellus + Jost, gradients, trellis pattern.
  The dark shade (`--color-blend`) only where pictures fade out and behind them (glow, shadows).
  Product covers raw and edge to edge — no device mockups, no padding or frames.
- All page text lives in `src/copy/site.ts`.
- Tokens in `src/styles/tokens.css` with generic role names (`--color-primary`, `--color-accent`, `--color-blend`,
  `--gradient-tile-1`…) so a palette swap touches only that file. No hex or rgb in components; tints via
  `color-mix()` on a token. Shared bands: `.band-primary`, `.band-secondary` (global.css).

## Products

- `src/content/products.json` and `src/assets/products/*.webp` are written by the studio's export
  (`uv run python scripts/export_site.py --dest ../samisastudios.github.io`, run in the studio repo). Never hand-edit them.
- New product type → add it to `src/data/categories.ts` (the build fails otherwise).
- Buy buttons (owner 2026-12-11): one main shop + "In India? Pay in ₹ on MintLink" — rule in `src/lib/stores.ts`
  (kind's shop order; Payhip only when it leads, i.e. sticker kits; India-only products list there). Footer lists every shop, Payhip included (owner 2026-12-11).
- Home page picks: `src/data/featured.ts`.

## Fixed addresses — never move

- `/privacy/` — Stats tool privacy policy (registered with Instagram).
- `/barakah-beads/privacy-policy.html` — app policy linked from Google Play. Text mirrors
  `barakah-beads/store/privacy-policy.html`; change both together.
- `build.format: 'preserve'` keeps these paths; dynamic routes use `[param]/index.astro` so links end in `/`.

## Git

Commit straight to `main`. No `Co-Authored-By` or other Claude attribution lines.

## SEO

- Sitemap: `@astrojs/sitemap` → `/sitemap-index.xml` (robots.txt points to it); URLs match each page's canonical.
- Structured data (JSON-LD) from `src/lib/seo.ts`, passed to `Base` as `jsonLd`: Organization + WebSite (home),
  Product + BreadcrumbList (product pages, no price), MobileApplication (app page, free).
- Logo: gold S (`src/assets/brand/logo-s.png`; `logo-s-ink.png` on paper) via `BrandMark.astro` in header + footer;
  tab icon, Apple icon and search-engine logo (`public/favicon.ico` 16/32/48, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`: tight crop; `logo.png`: full mark) = the S on
  its dark green square, cut from the studio's `rendering/assets/logo/logo-mark.png`.
- Share pictures: `public/og.png` (home/default), `public/og-barakah-beads.png`, product cover per product page.
  Made from the site's own hero (no device frames); retake after a hero redesign.
