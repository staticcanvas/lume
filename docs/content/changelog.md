---
title: Changelog
description: Release history for Lume.
eyebrow: Project history
---

## Unreleased · after v0.25.0

- Consolidates page descriptions so front matter is the single source for the visible lead and generated metadata.
- Documents the current priority-aware placement, viewport-safe content, and polished tooltip presentation updates.
- Fixes explicit tooltip direction updates before trigger layout has produced measurable geometry.

- Groups the local release-candidate work for formatting, trusted HTML, Playground tooling, diagnostics, themes, and placement improvements.
- `v0.25.0` is the current released version; these changes are not included in that release.

## 0.25.0

- Includes the current tooltip presentation, formatting, Playground, theme, splash gallery, diagnostics, and viewport-placement improvements documented in the repository changelog.

## 0.3.0

- Adds a complete Hugo documentation site with getting started, API reference, guides, theme gallery, playground, FAQ, accessibility, browser support, and comparison pages.
- Adds twenty themes and ten motion presets, including reduced-motion handling and practical positioning examples.
- Adds boundary, padding, custom-container, vertical-containment, and arrow-alignment controls for constrained layouts.
- Adds `update()` for runtime content changes and `observeMutations` for dynamic DOM binding.
- Adds lightweight token formatting for tooltip content without HTML parsing.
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
