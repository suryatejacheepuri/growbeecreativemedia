# Logo assets

Each brand has optimized raster logos (max width 512px, aspect ratio preserved):

- `{name}.avif` — preferred in supporting browsers
- `{name}.webp`
- `{name}.jpg` — fallback

Rendered via `BrandLogo` (`<picture>`). Sources of truth for paths and dimensions: `src/config/site.ts`.

Regenerate from Project store JPGs:

```bash
node scripts/optimize-logos.mjs
```