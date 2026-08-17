---
title: Changelog
description: Release history for Lume.
eyebrow: Project history
---

## 0.3.0

- Adds a complete Hugo documentation site with getting started, API reference, guides, theme gallery, playground, FAQ, accessibility, browser support, and comparison pages.
- Adds twenty themes and ten motion presets, including reduced-motion handling and practical positioning examples.
- Adds boundary, padding, custom-container, vertical-containment, and arrow-alignment controls for constrained layouts.
- Adds `update()` for runtime content changes and `observeMutations` for dynamic DOM binding.
- Changes content to plain text by default; trusted HTML requires `allowHTML: true`.
- Improves runtime validation, deterministic IDs, lifecycle cleanup, first-render measurement, and scheduled `ResizeObserver` updates.
- Adds V8/LCOV coverage, Codecov publishing, bundle-size checks, npm and JSR metadata, and tagged GitLab Pages deployment.
- Improves documentation first-paint theme restoration, responsive layout, typography, API examples, accessibility guidance, and motion examples.

## 0.2.0

- Adds smart viewport collision handling for four preferred directions.
- Adds declarative discovery through `[data-lume]` attributes.
- Adds dynamic node binding and orphan tooltip cleanup through `MutationObserver`.
- Adds CSS custom property controls and twenty documented theme variants.
- Adds ten motion presets with reduced-motion handling.
- Ships ESM, browser, CommonJS, and TypeScript entrypoints.

## 0.1.0

- Initial Lume tooltip engine implementation.
