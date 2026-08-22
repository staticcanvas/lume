## Lume 0.27.0 Release Notes

### _**Added**_

- Added semantic LIRL structures for minimal, simple, and advanced tooltip tiers, including eyebrows, rows, labels, values, chips, footers, lists, and line breaks.
- Added the `{emp}` LIRL token for theme-aware emphasis callouts and editor syntax definitions for VS Code, Neovim, and Zed.
- Added ordered automatic placement priorities through `data-lume-priority` and the `priority` option.
- Added optional status dots, a built-in outlined `info` icon, and contrast-safe pastel text colors.
- Added trusted HTML and CSS editing, selection-aware formatting controls, persistent tooltip inspection, and configuration controls to the Playground.
- Added documentation for tooltip tiers, priority-aware placement, formatting, trusted HTML, diagnostics, downloads, and release validation.

### _**Changed**_

- Updated smart collision handling to choose the first fitting priority before clamping and to account for the complete tooltip rectangle at viewport edges.
- Refined the default tooltip presentation with denser typography, theme-aware borders and panels, compact rows and chips, and consistent motion timing.
- Constrained wide and tall authored content to the viewport, with internal scrolling for unusually large values.
- Updated the splash showcase with structured examples for releases, validation, lifecycle, accessibility, compatibility, and interaction states.
- Improved the Playground's responsive editor layout, syntax previews, content preview, fullscreen mode, and generated code examples.
- Improved documentation search, keyboard navigation, responsive layouts, release downloads, and package guidance.

### _**Fixed**_

- Preserved an explicitly requested tooltip direction during updates when trigger geometry is not yet measurable, while retaining smart collision handling after layout.
- Fixed edge placement so top and bottom tooltips can fall back horizontally instead of overflowing the viewport.
- Fixed Playground editor sizing, mode-specific controls, formatting-preview containment, and narrow-screen layouts.
- Fixed mobile splash sizing and alignment for long example labels.

### _**Validation**_

- 46 Vitest tests pass.
- Source coverage is 94.32% statements and 78.34% branches.
- Minified bundle size is 17,348 bytes (5,109 bytes gzip).
- ESLint, Hugo docs build, bundle-size validation, and release-artifact validation pass.
