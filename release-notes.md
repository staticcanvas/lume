## Lume 0.9.0 Release Notes

### _Added_

- Added the Hugo documentation site with getting started, API, guides, themes, playground, FAQ, accessibility, browser support, and comparison documentation.
- Added twenty documented themes and ten CSS motion presets with reduced-motion handling.
- Added boundary-aware positioning with configurable padding, custom-container coordinates, vertical containment, and arrow alignment.
- Added the `update()` API for refreshing dynamic tooltip content.
- Added configurable mutation observation through `observeMutations`.
- Added configurable hover and click actions with keyboard, touch, outside-click, and Escape dismissal support.
- Added configurable motion intensity and show/hide delays.
- Added safe rich-text formatting tokens for trusted lightweight content.
- Added optional application-owned SVG icons before tooltip titles with accessible decorative semantics.
- Added configurable left, center, or right horizontal alignment for top and bottom tooltip placement.
- Added per-trigger smart collision overrides for deliberate showcase placement.
- Added representative playground triggers, syntax-highlighted HTML examples, and package endpoint examples for npm, pnpm, Bun, jsDelivr, and JSR.
- Added npm, JSR, and Codecov Shields.io badges.
- Added GitLab Pages deployment for manual SemVer-tagged releases.
- Added Vitest V8 coverage and Codecov upload support.
- Added versioned, accessible downloads documentation for archive, bundle, and source-map assets.
- Added optional `lume-metrics` performance instrumentation and `lume-debug` Logcad diagnostics builds.

### _Changed_

- Plain text rendering is now the default; trusted HTML requires `allowHTML: true`.
- Repositioning is coalesced through `requestAnimationFrame` and active elements are monitored with `ResizeObserver`.
- Invalid selector and numeric options receive development-time fallback diagnostics.
- Documentation first-paint theme selection now applies before stylesheets render.
- Documentation layout uses fluid width below 1440px and wider typography for readability.
- Documentation and playground layouts are responsive from 360px through tablet and desktop widths, with touch-sized controls and reduced-motion support.
- `npm run docs:serve` rebuilds the current browser bundle before starting Hugo and serves the generated `lume.mjs` runtime with cache-busting URLs.
- GitLab releases now publish `.zip` and `.tar.gz` archives and generate token-free release metadata for the Downloads page.
- Tooltip entry animations are suppressed after measurement so every activation stays anchored to its trigger.

### _Fixed_

- Fixed splash-page flip positioning so the tooltip remains aligned with its trigger.
- Fixed first-render tooltip motion so the reusable tooltip does not animate from the viewport origin or stale coordinates.
- Fixed the docs runtime reference so the freshly generated bundle is loaded instead of the obsolete `lume-extended.mjs` path.

### _Validation_

- 35 Vitest tests pass.
- Source coverage is 93.05% statements and 73.89% branches.
- Minified bundle size is 14,013 bytes (4,190 bytes gzip).
- ESLint, Hugo docs build, bundle-size validation, and live `docs:serve` runtime verification pass.
