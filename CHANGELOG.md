# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-08-17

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
