---
title: Comparison
description: How Lume compares to Floating UI, Tippy.js, React Tooltip, Radix Tooltip, and CSS-only tooltips, with a decision matrix for when to use each.
eyebrow: Guide · Comparison
---

## What Lume is

Lume is a zero-dependency contextual tooltip engine with priority-aware collision detection and
mutation-aware DOM lifecycle management. It targets one job: framework-agnostic, declarative,
smart-positioned tooltips at a small footprint — not a general popover/menu/dropdown toolkit.

## Bundle size (gzip, verified against bundlephobia)

| Library | Gzip size | Runtime deps |
|---|---|---|
| **Lume** | **5.2 KB** | None |
| Floating UI (`@floating-ui/dom`) | 8.2 KB | None (positioning only — no widget, CSS, or a11y wiring) |
| Tippy.js | 14.4 KB | Bundles `@popperjs/core` |
| React Tooltip | 14.6 KB | `@floating-ui/dom` + `clsx`; React not included |
| Radix Tooltip | 18.2 KB | `@floating-ui/*` + internal Radix packages; React (~40 KB+) not included |
| Hint.css / Balloon.css | ~1.5 KB | None (CSS-only) |

Lume is the smallest JavaScript option here and the only one with zero runtime dependencies — every
other JS library on this list pulls in Popper or Floating UI as a separate package.

## Feature matrix

| Capability | Lume | Floating UI | Tippy.js | React Tooltip | Radix Tooltip | Hint.css |
|---|---|---|---|---|---|---|
| Zero runtime deps | Yes | Yes | No | No | No | Yes |
| Smart collision / flip | Yes | Positioning only | Yes | Yes | Yes | No |
| Framework requirement | None | None | None | React | React | None |
| Auto-binds dynamically added DOM nodes | Yes (`MutationObserver`) | No | No | No | No | N/A |
| Declarative attribute API | Yes (`data-lume*`) | No | Partial | Yes | No (JSX props) | Yes |
| ARIA / WCAG wiring included | Yes | No | Yes | Partial | Yes | No |
| Ships CSS/theming | Yes | No | Yes | Partial | No | Yes |
| Rich content support | Yes (opt-in `allowHTML`) | N/A | Yes | Yes | Yes | No |

## When to use Lume

- Static or server-rendered sites with no JavaScript framework and a bundle-size budget.
- Content injected dynamically outside a framework — CMS fragments, vanilla widgets, progressively
  enhanced pages — where triggers need to bind automatically as they appear.
- Documentation sites and design systems that want smart positioning and shipped CSS without adopting
  Popper or Floating UI as a dependency.

## When not to use Lume

- **Plain static text, near-zero budget, no dynamic positioning needs** — Hint.css/Balloon.css is
  smaller, at the cost of no collision detection (tooltips can clip near viewport edges).
- **Building a custom design system's positioning primitive from scratch** — reach for Floating UI
  directly; it's a positioning engine, not a tooltip component.
- **Already a React app needing maximum accessibility rigor and willing to write your own styles** —
  Radix Tooltip is the more rigorous primitive, at a larger combined footprint once React is counted.
- **Already a React app wanting a declarative drop-in with less setup than Radix** — React Tooltip is a
  reasonable default there.
- **Content needs to be interactive** (buttons, links, form controls inside the popup) — tooltips are
  non-interactive by accessibility convention; use a dialog or popover component instead. See the
  [Accessibility guide]({{< relref "accessibility" >}}).

## Native alternative: Popover API / `<dialog>`

Worth watching, not yet a substitute. The Popover API and `<dialog>` handle show/hide and top-layer
stacking natively, but they do not provide anchor-relative smart positioning on their own — that
requires CSS anchor positioning, which is Chromium-only at the time of writing. Treat native popover
support as complementary to Lume's positioning logic, not a replacement for it.

## Benchmark methodology

Bundle sizes above come from `bundlephobia`'s public API for each competitor's published package and
from Lume's own local production build (`dist/lume/dist/lume.min.js`), gzip-compressed — reproduce with
`npm run bench:size`.

DOM element count, hover responsiveness, and accessibility-compliance are measured with Playwright and
`axe-core` against isolated fixture pages (`scripts/benchmark/fixtures/`), each library loaded from its
own CDN build so no competitor becomes a project dependency — reproduce with `npm run bench:runtime`.
30 triggers per fixture, hovered in sequence under each library's own default configuration (no
delay-normalization across libraries):

| Library | Idle DOM nodes | Peak DOM nodes (after hovering 30 triggers) | Axe violations |
|---|---|---|---|
| Lume | 39 | 44 | 3 |
| Floating UI | 40 | 40 | 3 |
| Tippy.js | 42 | 50 | 3 |
| Hint.css | 39 | 39 | 2 |
| React Tooltip | 41 | 44 | 3 |
| Radix Tooltip | 39 | 39 | 2 |

Every fixture shares the same minimal page shell (no `main` landmark, no `h1`), which axe-core counts
as 2 baseline violations regardless of library — read the violation column relative to that baseline
of 2, not zero. Lume's one extra violation is `region` (its shared tooltip node sits outside any
landmark); the CSS-only and portal-based libraries don't trigger it in this fixture. DOM growth
confirms Lume's single-node-reuse design: 30 triggers add 5 nodes total, in the same range as the
other single-shared-node implementations (Floating UI, React Tooltip) and well below Tippy.js, which
mounts a popper node per shown instance.

Re-run both scripts when a competitor ships a major version, or before a Lume release that changes
positioning or DOM structure — this is a manual, occasional check, not CI-gated.
