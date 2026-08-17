## Lume 0.3.0 Release Notes

### _Added_

- Added the Hugo documentation site with getting started, API, guides, themes, playground, FAQ, accessibility, browser support, and comparison documentation.
- Added twenty documented themes and ten CSS motion presets with reduced-motion handling.
- Added boundary-aware positioning with configurable padding, custom-container coordinates, vertical containment, and arrow alignment.
- Added the `update()` API for refreshing dynamic tooltip content.
- Added configurable mutation observation through `observeMutations`.
- Added npm, JSR, and Codecov Shields.io badges.
- Added GitLab Pages deployment for manual SemVer-tagged releases.
- Added Vitest V8 coverage and Codecov upload support.

### _Changed_

- Plain text rendering is now the default; trusted HTML requires `allowHTML: true`.
- Repositioning is coalesced through `requestAnimationFrame` and active elements are monitored with `ResizeObserver`.
- Invalid selector and numeric options receive development-time fallback diagnostics.
- Documentation first-paint theme selection now applies before stylesheets render.
- Documentation layout uses fluid width below 1440px and wider typography for readability.

### _Validation_

- 24 Vitest tests pass.
- Source statement coverage is 93.58%.
- Minified bundle size is 3.18 KB gzip.
