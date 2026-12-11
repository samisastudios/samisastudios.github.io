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
- Look (owner-approved 2026-12-11): dark shade + gold, Marcellus + Jost, gradients, trellis pattern. No burgundy.
  Product covers raw and edge to edge — no device mockups, no padding or frames.
- All page text lives in `src/copy/site.ts`; tokens in `src/styles/tokens.css` — no hex in components.

## Products

- `src/content/products.json` and `src/assets/products/*.webp` are written by the studio's export
  (`uv run python scripts/export_site.py --dest ../samisastudios.github.io`, run in the studio repo). Never hand-edit them.
- New product type → add it to `src/data/categories.ts` (the build fails otherwise).
- Home page picks: `src/data/featured.ts`.

## Fixed addresses — never move

- `/privacy/` — Stats tool privacy policy (registered with Instagram).
- `/barakah-beads/privacy-policy.html` — app policy linked from Google Play. Text mirrors
  `barakah-beads/store/privacy-policy.html`; change both together.
- `build.format: 'preserve'` keeps these paths; dynamic routes use `[param]/index.astro` so links end in `/`.

## Git

Commit straight to `main`. No `Co-Authored-By` or other Claude attribution lines.
