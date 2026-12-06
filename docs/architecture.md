# Architecture

> Owned by the architect. Updated in the same PR as any change that alters it.

## Shape
Static Astro site (`src/pages`, `src/layouts`, `src/content/docs`) built to `dist/` and served by Cloudflare Workers static assets (`wrangler.jsonc`).
`product.config.json` is the single description of the product to the site. The changelog page reads the product repo's releases at **build time**.

## Stack
Astro, `@astrojs/sitemap`, TypeScript, Wrangler. Versions are refreshed live at `/bootstrap`; the decision is recorded as an ADR.

## Contracts
`/sitemap-index.xml` and `/robots.txt` are generated; `404.astro` is served for unknown paths; `product.config.json` keys are consumed by `src/lib/product.ts`.

## Invariants
_TODO: rules that must stay true (data ownership, trust boundaries, public contracts)._

## Decisions
See [`docs/decisions/`](decisions/README.md).
