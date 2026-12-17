# Postcode Lite

An Astro-hosted, faithful mirror of the current Postcode Lite website. The project preserves the original design, content, assets and public `.htm` URL structure, with telephone details removed as requested.

## Commands

```sh
pnpm install
pnpm dev
pnpm build
```

The production build is emitted to `dist/`.

The mirrored website lives in `mirror/`, so Astro copies every legacy URL and asset without rewriting it. `scripts/mirror-site.mjs` documents the source-page inventory and the phone-detail sanitisation applied during mirroring.

## Hostinger preview

Hostinger serves files in a directory called public before the Node server. The mirror directory keeps the original files outside that path. Astro copies them to dist during the build. Temporary domains receive a noindex header. The build also adds a noindex tag to preview HTML. Set POSTCODELITE_LIVE=yes and rebuild for production. Existing SDK page indexing restrictions are preserved.
