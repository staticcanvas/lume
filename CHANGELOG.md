# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.35.3]

> 2026-08-26

<!-- glmeta:changelog:start -->

### Added

- Configure bun test runner and bun lockfile support. ([e798597](https://gitlab.com/staticcanvas/lume/-/commit/e7985972ab6e980655ad3ad0cddcb4a250d12ffe) — @sgkens)
- Bootstrap standalone glmeta. ([9298387](https://gitlab.com/staticcanvas/lume/-/commit/9298387f8f2114bf540c646219d06aced88e12f8) — @sgkens)
- Complete release operations workflow. ([ed87d89](https://gitlab.com/staticcanvas/lume/-/commit/ed87d893ab9653db3bb64fd228d996be400773b3) — @sgkens)
- Redesign release downloads browser. ([cab49d5](https://gitlab.com/staticcanvas/lume/-/commit/cab49d59b15ce083e8600637407d271be2c5e304) — @sgkens)
- Load latest Lume from jsDelivr. ([127bc9b](https://gitlab.com/staticcanvas/lume/-/commit/127bc9b887b3b78a5189abc5db573c6bbc1a9e9c) — @sgkens)
- Make glmeta portable and harden releases. ([7811c9a](https://gitlab.com/staticcanvas/lume/-/commit/7811c9af946ab8565a594e235a00ec6ca483a26d) — @sgkens)

### Changed

- Update glmeta target, changelog, readme, changelog-meta, jsr, package*.json, release-notes. ([c881ce9](https://gitlab.com/staticcanvas/lume/-/commit/c881ce9fc37f0560923046032763d58e4f6d4bb6) — @sgkens)
- Update glmeta scope. ([8ad0cb9](https://gitlab.com/staticcanvas/lume/-/commit/8ad0cb9a78379ef76c75400b31f8be1de61f7b2b) — @sgkens)
- Update changelogs, changelog meta data and release notes. ([3ac146e](https://gitlab.com/staticcanvas/lume/-/commit/3ac146ea26b0793089e897f62be5b2d63ccc982a) — @sgkens)
- Maximize pipeline speed with DAG parallelism, caching and MR-centric rules. ([43ed05f](https://gitlab.com/staticcanvas/lume/-/commit/43ed05f3a462bb5507a488f383fd29380cc994c9) — @sgkens)
- Update glmeta document targets. ([be3dd8a](https://gitlab.com/staticcanvas/lume/-/commit/be3dd8adfe190d5559e4214818c3f793b3007e79) — @sgkens)
- Update glmeta targets. ([adadac5](https://gitlab.com/staticcanvas/lume/-/commit/adadac5287327c1af6c7a3dee371c49d3775125b) — @sgkens)
- Update readme.md codecov coverage tag. ([93f77e1](https://gitlab.com/staticcanvas/lume/-/commit/93f77e13f9356efa8a4e99da3eb2c4928f9a0b54) — @sgkens)
- Synchronize debug bundles and sourcemaps. ([654477c](https://gitlab.com/staticcanvas/lume/-/commit/654477cdf16f163a16d66750b7119fdfe22f275f) — @sgkens)
- Update changelog and release notes. ([12c96e0](https://gitlab.com/staticcanvas/lume/-/commit/12c96e0333fe32aa3b9afad956ac698b690704c8) — @sgkens)
- Update code format to uniformity - missing js lib. ([2607e64](https://gitlab.com/staticcanvas/lume/-/commit/2607e6408fa4a48b6880a588ab80ee0b4d58ae43) — @sgkens)
- Update code format to uniformity. ([442e440](https://gitlab.com/staticcanvas/lume/-/commit/442e440bffbc641952da91fff902e300e9546885) — @sgkens)
- Synchronize 0.35.0 changelog and release notes. ([9f935f5](https://gitlab.com/staticcanvas/lume/-/commit/9f935f53c0bcf94662c094b4b6036556ecbdd747) — @sgkens)
- Prepare 0.35.0 artifacts and documentation changelog. ([b33462c](https://gitlab.com/staticcanvas/lume/-/commit/b33462c4b9a6d18933ad33899ce23257d5362966) — @sgkens)
- Removing glmeta into its own repository staticcanvas/glmeta. ([bab158d](https://gitlab.com/staticcanvas/lume/-/commit/bab158dd365303a9157f46ee8c2a0a8321053b0d) — @sgkens)
- Prepare 0.34.0 artifacts. ([191f645](https://gitlab.com/staticcanvas/lume/-/commit/191f6450ea36df03a922fa31a2848d9ca1c55092) — @sgkens)
- Add guarded GitHub repository cleanup. ([7e24bad](https://gitlab.com/staticcanvas/lume/-/commit/7e24bad2d0743bfbe83e2fa07842d390bb86d6e5) — @sgkens)
- Prepare 0.31.0 documentation. ([3d36af4](https://gitlab.com/staticcanvas/lume/-/commit/3d36af4d8d8fe8946388e5040fea2b1a23b40b0d) — @sgkens)
- Refresh releases before local serve. ([41a626c](https://gitlab.com/staticcanvas/lume/-/commit/41a626c6c9568c7b55ffe51874f4d3738b263a72) — @sgkens)
- Update jslibs manifests npm,jsr. ([afd0d38](https://gitlab.com/staticcanvas/lume/-/commit/afd0d385cfc0e55f121a236f3d626f2ef6d27d4a) — @sgkens)

### Fixed

- Use direct gitlab rest api for release creation with automatic update on conflict. ([bafe190](https://gitlab.com/staticcanvas/lume/-/commit/bafe190e707cb0a4994f83d424ce064238212af5) — @sgkens)
- Support gitlab api key and omit ref flag in release job. ([783f34b](https://gitlab.com/staticcanvas/lume/-/commit/783f34be7257da3e1dd8585596245ce13ae17a4a) — @sgkens)
- Include changelog json and readmes in release scope paths. ([535eb3d](https://gitlab.com/staticcanvas/lume/-/commit/535eb3dae69e79e0dcb9d0152ae7736383e919ca) — @sgkens)
- Align prepared release identity. ([0a50eb8](https://gitlab.com/staticcanvas/lume/-/commit/0a50eb840c6e8737b30542c5c77e4a4b91c84075) — @sgkens)
- Support compact package manifests. ([2765895](https://gitlab.com/staticcanvas/lume/-/commit/276589590bee300acd2d0904f38d9a5d20b1b7ff) — @sgkens)
- Keep package lock version synchronized. ([0777930](https://gitlab.com/staticcanvas/lume/-/commit/07779301b6c3946525bba907e10f278f1ad6c4d4) — @sgkens)
- Load optional runtime modules explicitly. ([160bcac](https://gitlab.com/staticcanvas/lume/-/commit/160bcac3d63f5724979c4ea6559e09afa01defb3) — @sgkens)

<!-- glmeta:changelog:end -->

## [0.35.2]

> 2026-08-26


## [0.35.0]

> 2026-08-26


## [0.34.0]

> 2026-08-26


## [0.33.0]

> 2026-08-26


## [0.31.0]

> 2026-08-26


## [0.30.1]

> 2026-08-24


## [0.29.0]

> 2026-08-24


## [Unreleased]


### Added

- Added opt-in glmeta changelog and release-note generation with protected manual content, Conventional Commit categorization, finalization support, automatic GitLab release baselines, and an explicit historical `FromTag` override.

## [0.28.0]

> 2026-08-23


### Added

- Added the `{emp}` LIRL semantic token for theme-aware emphasis callouts.
- Added LIRL syntax definitions and setup guidance for VS Code, Neovim, and Zed.
- Added repo-local PowerShell automation for Conventional Commit versioning, canonical README badges, coverage tags, table-of-contents generation, and opt-in GitLab project metadata synchronization, with a public runner, dedicated scripts directory, and separate repository configuration and metadata files.
- Added an ANSI truecolor ASCII header, live LazyLog messages for every metadata action, and a separate color-coded final execution report.
- Added a configuration-driven README header generator with shared project identity, badge styling, colors, package paths, and GitLab description metadata.

### Changed

- Documented the glmeta script responsibilities and added a root README tools reference for repository metadata, CI runtime, badge, release-download, and generic-package automation.

### Fixed

- Preserved an explicitly requested tooltip direction during updates when trigger geometry is not measurable yet, while retaining smart collision handling after layout.
- Published the registry-specific README as `README.md` in the staged package so npm and JSR display the intended package documentation.
- Corrected copied GitLab metadata catalogs and configuration so they target Lume instead of TypeFlow.
- Corrected GitLab release metadata generation so paginated package responses remain separate records instead of becoming a nested package array.

## [0.25.0]

> 2026-08-19

### Added

- Added the dedicated downloads page with versioned release assets and accessible download links.
- Added format and HTML-content guides with live tooltip examples.
- Added composite formatting tokens with the `{/lme}` terminator and eight safe pastel text-color classes.
- Added a selection-aware Playground formatting toolbar for wrapping title and description text with supported tokens.
- Added Playground text/HTML description modes with a trusted-HTML advisory, syntax-highlighted HTML/CSS editors, and generated CSS preview support.
- Added optional `lume-metrics.js` and `lume-debug.js` builds for performance and Logcad diagnostics.

### Changed

- Consolidated documentation page descriptions so front matter is the single visible and metadata source.
- Updated the Playground and release documentation to reflect priority-aware placement and the current tooltip presentation system.
- Changed Hugo Pages publishing to write directly to the repository-level `public/` artifact.
- Improved release download semantics with version-specific release-note names, asset-group labels, and stronger keyboard focus styling.
- Updated the playground so all preview triggers receive the active title, description, formatting, and configuration values.
- Changed the Playground content editors to full-width rows for title and description editing.
- Changed the Playground HTML mode to show HTML and CSS editors side by side for application-owned tooltip design.
- Fixed responsive Playground editor typography so the editable text and syntax preview retain the same apparent size.
- Fixed HTML mode to share the dedicated editor typography while keeping the token formatting toolbar in Text mode only.
- Updated Playground control wiring so HTML mode is visible in the live preview status, selector input is validated, and mutation observation follows its control.
- Fixed the Playground HTML editor and syntax mirror to use one shared font size and line height in every mode.
- Changed HTML mode to omit tooltip titles and allow authored CSS to define the HTML tooltip container padding.
- Updated README.md and README-npm.md with current formatting, trusted HTML, interaction, lifecycle, and diagnostics features and corrected stale defaults.
- Changed the Playground formatting toolbar to emit LIRL groups with the shared `{/lme}` terminator, including single-style groups.
- Added Playground controls for line breaks, unordered and ordered lists, list items, and a live formatting example with compact themed markers.
- Added compact unordered-list dots and subtle numbered-list orbs using theme-aware CSS variables.
- Changed Playground formatting layout so list controls precede the live example and Text mode labels the editor as Text content.
- Added a current-content preview and a persistent Show tooltip/Hide tooltip interaction for inspecting the active theme and settings while editing.
- Refined Playground preview-header spacing and the current-content formatting preview layout.
- Fixed the current-content preview so its label and preview remain inside the `.format-example` container below the editor.
- Added a Playground feature reference covering triggering, reusable instance nodes, formatting tokens, LIRL, motion presets, and positioning alignment.
- Changed the default tooltip stylesheet to use the tooltip-native density, typography, borders, chips, compact rows, and motion timing from the design reference.
- Changed documentation theme previews to inherit the default tooltip geometry while preserving each theme's color treatment and effects.
- Added minimal, simple, and advanced tooltip tiers with semantic LIRL structures for eyebrows, paragraphs, rows, labels, values, chips, and footers.
- Added contrast-safe derived text colors, a Playground tier selector, and a tooltip tiers guide covering the nine reference layouts.
- Added optional colored status dots with four shell positions and a built-in outlined `info` icon.
- Updated the splash showcase with the nine reference examples plus release, validation, lifecycle, accessibility, and interaction examples.
- Expanded the splash gallery with Git-style date formatting and release lifecycle examples, and fixed responsive row sizing so long labels remain aligned.
- Added two further showcase rows for verification, migration, provenance, compatibility, and release support scenarios, with a six-column desktop composition for more comfortable labels.
- Applied a shared progressive visual grade to all built-in themes with derived panel, border, and contrast-safe text tokens plus a subtle accent hairline.
- Prevented long content, semantic values, chips, footers, and minimal-tier text from escaping the tooltip shell, and softened status dots into single-color pastel indicators.
- Added explicit `data-lume-direction="auto"` placement and enabled it for the splash grid so edge examples choose the safest available side.
- Added ordered automatic placement priorities through `data-lume-priority` and the `priority` option.
- Updated smart collision handling to select a fitting priority fallback before clamping coordinates, preventing preferred placements from appearing partially outside the viewport.
- Constrained tooltip width and tall content to the viewport, with internal content scrolling for unusually large authored values.
- Updated the documentation runtime entry point to the current ESM build so the splash uses the same priority-aware placement logic as the package source.
- Fixed edge placement to consider the full tooltip rectangle, allowing top/bottom placements to fall back horizontally when they would overflow; hidden internal scrollbars remain available for long content.
- Added a green Healthy release example to complete the splash showcase grid.
- Updated README, README-npm, API guides, and Playground controls for priority-aware placement, viewport containment, structured tiers, info icons, pastel dots, and the completed splash gallery.
- Changed the Lists and breaks toolbar placement to sit directly below Wrap selection.
- Changed Playground syntax notes to follow Lists and breaks and made the formatting example render the current Text or HTML description.
- Added JSDoc coverage for the authored runtime, optional modules, build configuration, release scripts, and documentation helpers.
- Added release artifact validation for bundle files, archives, PowerShell helper syntax, Hugo output, and generated release metadata.
- Expanded the playground with grouped configuration controls, fullscreen mode, metrics/debug toggles, and formatted code examples.
- Improved documentation search with relevance ranking, multi-word queries, highlighted matches, contextual snippets, and keyboard navigation.
- Improved responsive documentation behavior across 360px mobile, tablet, and desktop layouts.
- Refined the narrow splash preview grid so example labels remain readable and aligned.

### Fixed

- Added an idle fade to the documentation sidebar scrollbar; it becomes fully visible on hover and during scrolling.
- Kept the splash preview centered while giving its narrow mobile artwork enough width for the example controls.

## [0.20.3]

> 2026-08-19

### Added

- Added version-synchronized documentation metadata, install tabs, and a versioned Downloads page with release archives.
- Added horizontal tooltip alignment controls and complete tooltip configuration controls to the Playground.
- Added the expanded splash configuration matrix and optional metrics and Logcad debug builds.

### Changed

- Expanded the Playground into a dedicated full-width layout with grouped controls, copy actions, formatting guidance, and trusted HTML examples.
- Improved documentation search with relevance ranking, multi-word queries, highlighted matches, contextual snippets, and keyboard navigation.
- Improved responsive documentation layouts, splash matrix sizing, mobile labels, sidebar behavior, tooltip arrows, and table-of-contents highlighting.
- Added the formatting guide, live token preview, trusted HTML showcase, complete guide navigation, and StaticCanvas branding examples.
- Added SVG license headers and ordered GitLab Pages/runtime-badge CI stages.

### Fixed

- Fixed Playground control ordering, narrow-screen content containment, arrow alignment, and mobile splash stability.
- Fixed Pages deployment dependencies and synchronized the published npm and JSR bundles with the `v0.20.3` release.

## [0.9.0] - 2026-08-18

### Added

- Core `Lume` tooltip engine class with zero dependencies.
- Hardware-accelerated positioning utilizing `translate3d(x, y, 0)`.
- Smart boundary collision detection for automatic direction flipping (`top`, `bottom`, `left`, `right`).
- HTML5 data attribute declarative configuration (`data-lume`, `data-lume-title`, `data-lume-content`, `data-lume-direction`, `data-lume-offset`, `data-lume-class`).
- MutationObserver automation for auto-binding dynamic elements and auto-cleaning removed elements.
- Reusable DOM tooltip singleton architecture.
- Modular build configurations for ESM, CJS, UMD, and minified bundles.
- JSR package configuration (`jsr.jsonc`) and TypeScript typings (`lume.d.ts`).
- Full CSS styling suite with CSS custom properties and directional arrow mechanics (`lume.css`).
- Hugo documentation site with getting started, API, guides, theme gallery, playground, FAQ, accessibility, browser support, and comparison pages.
- Twenty documented themes and ten motion presets with reduced-motion support.
- Public `update()` and `observeMutations` APIs for changing tooltip content and binding dynamic DOM content.
- Configurable boundary, padding, custom-container positioning, vertical containment, and arrow alignment.
- Vitest V8 coverage reporting, LCOV output, Codecov publishing, bundle-size quality checks, and tagged GitLab Pages deployment.
- npm, JSR, Codecov, package-size, and project-status badges.

### Changed

- Plain text is now the default content mode; trusted HTML requires `allowHTML: true`.
- Positioning and observation use scheduled animation-frame and `ResizeObserver` updates to reduce layout work.
- Runtime option validation, deterministic tooltip IDs, lifecycle cleanup, and first-paint documentation theme restoration improve reliability.
- Documentation layout and typography are responsive across desktop, tablet, and mobile viewports.
