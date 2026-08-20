# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Added the dedicated downloads page with versioned release assets and accessible download links.
- Added format and HTML-content guides with live tooltip examples.
- Added composite formatting tokens with the `{/lme}` terminator and eight safe pastel text-color classes.
- Added a selection-aware Playground formatting toolbar for wrapping title and description text with supported tokens.
- Added Playground text/HTML description modes with a trusted-HTML advisory, syntax-highlighted HTML/CSS editors, and generated CSS preview support.
- Added optional `lume-metrics.js` and `lume-debug.js` builds for performance and Logcad diagnostics.

### Changed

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
