<div align="left">

![Lume Banner](https://r2os.staticcanvas.me/logos/lume/lume-banner.svg)

[![license](https://img.shields.io/gitlab/license/staticcanvas/lume?style=flat-square&logo=gitlab&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://gitlab.com/staticcanvas/lume)
[![gitlab-pipeline](https://img.shields.io/gitlab/pipeline-status/staticcanvas/lume?style=flat-square&logo=gitlab&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://gitlab.com/staticcanvas/lume/-/pipelines)
[![codecov](https://codecov.io/gl/staticcanvas/lume/branch/v0.30.1/graph/badge.svg?token=RSEZ733CSB)](https://codecov.io/gl/staticcanvas/lume)
[![documentation](https://img.shields.io/badge/docs-online-0087af?style=flat-square&logo=gitbook&logoColor=ffffff)](https://staticcanvas.gitlab.io/lume)
[![gitlab-issues](https://img.shields.io/gitlab/issues/open/staticcanvas/lume?style=flat-square&logo=gitlab&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://gitlab.com/staticcanvas/lume/-/work_items?sort=created_date&state=opened&first_page_size=20)

[![gitlab-release](https://img.shields.io/gitlab/v/release/staticcanvas/lume?style=flat-square&logo=gitlab&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://gitlab.com/staticcanvas/lume/-/releases/permalink/latest)
[![gitlab-tag](https://img.shields.io/gitlab/v/tag/staticcanvas/lume?sort=semver&style=flat-square&logo=gitlab&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://gitlab.com/staticcanvas/lume/-/tags)

[![npm-version](https://img.shields.io/npm/v/@staticcanvas/lume?style=flat-square&logo=npm&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://www.npmjs.com/package/@staticcanvas/lume)
[![npm-downloads](https://img.shields.io/npm/dw/@staticcanvas/lume?style=flat-square&logo=npm&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://www.npmjs.com/package/@staticcanvas/lume)

[![jsr-version](https://img.shields.io/jsr/v/%40staticcanvas/lume?style=flat-square&logo=jsr&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://jsr.io/%40staticcanvas/lume)
[![jsdelivr-hitsperweek](https://img.shields.io/jsdelivr/npm/hw/@staticcanvas/lume?style=flat-square&logo=jsdelivr&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://cdn.jsdelivr.net/package/npm/@staticcanvas/lume)

[![runtime-badge](https://gitlab.com/api/v4/projects/staticcanvas%2FLume/jobs/artifacts/v0.30.1/raw/runtime-badge-flat.svg?job=generate-runtime-badge)](https://gitlab.com/api/v4/projects/staticcanvas%2FLume/jobs/artifacts/develop/raw/runtime-badge-flat.svg?job=generate-runtime-badge)

> **Lume** is a lightweight, zero-dependency JavaScript tooltip engine providing mutation-aware DOM lifecycle management, collision detection, and hardware-accelerated positioning.

</div>

---

> 🔹 Read the full documentation [here](https://staticcanvas.gitlab.io/lume/)

> 🔹 Use the playground [here](https://staticcanvas.gitlab.io/lume/playground/)

<details>
<summary><strong>📚 Table of Contents</strong></summary>

- [Features](#features)
- [Architecture](#architecture)
- [Installation](#installation)
  - [Package Manager](#package-manager)
  - [JSR Registry](#jsr-registry)
  - [Direct Browser Import (ESM / CDN)](#direct-browser-import-esm-cdn)
  - [Optional diagnostics](#optional-diagnostics)
- [Quick Start](#quick-start)
  - [1. Include Stylesheet & JavaScript](#1-include-stylesheet-javascript)
- [Practical Examples](#practical-examples)
  - [1. Declarative Markup](#1-declarative-markup)
    - [Basic Tooltip](#basic-tooltip)
    - [Tooltip with Header Title & Direction](#tooltip-with-header-title-direction)
    - [Priority-Aware Automatic Placement](#priority-aware-automatic-placement)
    - [Custom Offset Distance](#custom-offset-distance)
    - [Lightweight Formatting (data-lume-content)](#lightweight-formatting-data-lume-content)
    - [Inline Help Trigger (lume-inline)](#inline-help-trigger-lume-inline)
    - [Custom Element Variant (data-lume-class)](#custom-element-variant-data-lume-class)
  - [2. Programmatic Control](#2-programmatic-control)
  - [3. Dynamic DOM & SPA Lifecycle](#3-dynamic-dom-spa-lifecycle)
    - [Dynamic Vanilla JS Insertion](#dynamic-vanilla-js-insertion)
    - [React Integration](#react-integration)
    - [Vue 3 Integration](#vue-3-integration)
  - [4. Theming Recipes](#4-theming-recipes)
    - [Global Custom Theme](#global-custom-theme)
    - [Per-Element Themes (e.g. Danger & Success Variants)](#per-element-themes-eg-danger-success-variants)
  - [5. Custom Animation Recipes](#5-custom-animation-recipes)
    - [Smooth Scale & Fade In](#smooth-scale-fade-in)
    - [Custom Transition Duration](#custom-transition-duration)
- [Tools](#tools)
  - [Repository metadata automation](#repository-metadata-automation)
  - [CI and release scripts](#ci-and-release-scripts)
- [API Reference](#api-reference)
  - [Constructor Options](#constructor-options)
  - [Data Attributes](#data-attributes)
  - [Instance Methods](#instance-methods)
  - [CSS Variables](#css-variables)
  - [License](#license)

</details>

## **Features**

- **Ultra-Lightweight & Zero-Dependency**: Pure vanilla JavaScript with no runtime overhead.
- **Single-Node DOM Recycling**: Reuses a single `.lume-tooltip` node across all triggers to eliminate DOM bloat and thrashing.
- **Hardware-Accelerated Positioning**: Coordinates calculated using `translate3d(x, y, 0)` and `will-change`.
- **Priority-Aware Collision Detection**: Evaluates the complete tooltip rectangle, tries ordered fallback sides, and clamps only as a final safeguard when viewport or boundary space is constrained.
- **Mutation-Aware Lifecycle**: Automatically binds dynamically inserted elements and cleans up ghost tooltips when elements are deleted.
- **Easily Themed & Animated**: Customizable with standard CSS Custom Properties and active state transitions.
- **Formatting Tokens**: Safely renders supported text tokens, including emphasis, code, lists, line breaks, and composite pastel styles terminated with `{/lme}`.
- **Editor Syntax Support**: Ships LIRL syntax definitions for VS Code, Neovim, and Zed under `editors/` so `data-lume*` attributes remain readable in source files.
- **Trusted HTML Mode**: Renders application-owned `data-lume-content` markup only when `allowHTML: true` is explicitly enabled.
- **Configurable Interaction**: Supports hover/focus and click/tap activation, alignment, delays, motion intensity, custom containers, boundaries, and per-trigger overrides.
- **Reference Presentation Tiers**: Minimal, simple, and advanced tooltip layouts support structured LIRL content for compact facts, title/body help, and data-rich cards.
- **Visual Decorations**: Supports a CSS-only outlined `info` icon and custom-color circular status dots rendered as softened pastel indicators.
- **Viewport-Safe Content**: Constrains tooltip width to the viewport and scrolls unusually tall content inside the content region without exposing unnecessary scrollbars.
- **Optional Diagnostics**: `@staticcanvas/lume/metrics` provides counters and timings; `@staticcanvas/lume/debug` integrates lifecycle logging with Logcad.
- **Accessible**: Built-in keyboard navigation support (`focus`/`blur`) and ARIA roles (`role="tooltip"`, `aria-hidden`).

---

## **Architecture**

Lume operates as a singleton or instance-based manager that binds declarative HTML5 data attributes to viewport-aware positioning routines. DOM additions and removals are intercepted using a `MutationObserver` to prevent memory leaks and orphan tooltip instances.

```mermaid
flowchart TD
    A[Trigger Event: mouseenter / focus] --> B[Resolve Data Attributes]
    B --> C[Check Reusable Tooltip Element]
    C --> D[Calculate Target & Viewport Coordinates]
    D --> E{Collision Detected?}
    E -- Yes --> F[Invert Direction Vector]
    E -- No --> G[Maintain Preferred Direction]
    F --> H[Apply translate3d Coordinates]
    G --> H
    H --> I[Attach Passive Scroll & Resize Listeners]
    I --> J[Set aria-hidden false & lume-active class]
```

---

## **Installation**

### Package Manager

```bash
# npm
npm install @staticcanvas/lume

# pnpm
pnpm add @staticcanvas/lume

# bun
bun add @staticcanvas/lume
```

### JSR Registry

```bash
# deno
deno add jsr:@staticcanvas/lume
```

### Direct Browser Import (ESM / CDN)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@staticcanvas/lume@0.25.0/src/lume.css" />
<script type="module">
  import { Lume } from 'https://cdn.jsdelivr.net/npm/@staticcanvas/lume@0.25.0/dist/lume.mjs';
  new Lume();
</script>
```

### Optional diagnostics

The core bundle has no diagnostics overhead. Add metrics when measuring an integration, and add the debug helper when inspecting lifecycle behavior:

```bash
npm install @staticcanvas/logcad
```

```javascript
import { Lume } from '@staticcanvas/lume';
import { createLumeMetrics } from '@staticcanvas/lume/metrics';
import { createLumeDebug } from '@staticcanvas/lume/debug';

const lume = new Lume();
const metrics = createLumeMetrics(lume);
const debug = createLumeDebug(lume);

console.table(metrics.snapshot());
// metrics.dispose();
// debug.dispose();
```

Metrics include activation and dismissal counts, show/reposition timing, active state, trigger count, and direction or motion totals. Debug messages use `@staticcanvas/logcad` v0.6+ and can be detached at any time.

---

## **Quick Start**

### 1. Include Stylesheet & JavaScript

```javascript
// main.js
import '@staticcanvas/lume/css';
import { Lume } from '@staticcanvas/lume';

// Automatically discovers and binds [data-lume] and [data-lume-content] elements
const lume = new Lume();
```

Or via HTML:

```html
<link rel="stylesheet" href="./node_modules/@staticcanvas/lume/src/lume.css" />
<script type="module">
  import { Lume } from './node_modules/@staticcanvas/lume/dist/lume.mjs';
  new Lume();
</script>
```

---

## **Practical Examples**

### 1. Declarative Markup

#### Basic Tooltip

```html
<button data-lume="Save project changes">Save</button>
```

#### Tooltip with Header Title & Direction

```html
<button
  data-lume="Export dataset as CSV, JSON, or XML format."
  data-lume-title="Export Options"
  data-lume-direction="bottom"
>
  Export
</button>
```

#### Priority-Aware Automatic Placement

Use `auto` with a comma-separated priority list. Lume tries each side in order only when the complete tooltip rectangle fits; fixed directions use the same list when their preferred side cannot contain the tooltip.

```html
<button
  data-lume="This tooltip chooses the first fitting side."
  data-lume-direction="auto"
  data-lume-priority="top,left,bottom,right"
>
  Safe placement
</button>
```

#### Custom Offset Distance

```html
<!-- Position tooltip 24px away from target instead of default 14px -->
<button data-lume="Notifications and alerts" data-lume-direction="right" data-lume-offset="24">
  Alerts
</button>
```

#### Lightweight Formatting (`data-lume-content`)

Lume parses a small formatting vocabulary into DOM nodes without parsing HTML. Supported tokens include `{b}`, `{i}`, `{c}`, `{s}`, `{l}`, `{u}`, `{mark}`, `{kbd}`, `{emp}`, `{ol}`, `{li}`, and `{br}`. Compatible inline styles can be combined with colon-separated names, for example `{sp-blue:b:u:i}Pastel emphasis{/lme}`. Composite styles use the safe `{/lme}` terminator; unsupported styles and malformed tokens remain text.

```html
<button
  data-lume-title="User Status"
  data-lume-content="Status: {b}Online{/b}{br}{s}Last active 2m ago{/s}"
  data-lume-direction="top"
>
  Profile
</button>
```

Use `{ol}` with `{li}` for a numbered list: `{ol}{li}First{/li}{li}Second{/li}{/ol}`.

Use `{emp}` for an important note, feature callout, or extra context. It renders a compact text block with a theme-colored square marker: `{emp}Important note{/lme}`.

For application-owned markup such as a trusted user card, pass `allowHTML: true` when creating the instance. This is an explicit trusted-content mode, not an HTML sanitizer; never pass user-supplied or unsanitized server content. Interactive cards with links or controls belong in a popover or dialog rather than a tooltip.

```javascript
import { Lume } from '@staticcanvas/lume';
import '@staticcanvas/lume/css';

new Lume({ allowHTML: true });
```

```html
<button data-lume-content="<strong>Status:</strong> <span class='status'>Online</span>">
  Account status
</button>
```

#### Inline Help Trigger (`lume-inline`)

```html
<p>
  The service uses an in-memory
  <span
    class="lume-inline"
    data-lume="In-memory key-value data structure store used as a distributed cache."
    data-lume-title="Redis Engine"
    data-lume-direction="top"
  >
    Redis Cache
  </span>
  to handle high throughput.
</p>
```

#### Custom Element Variant (`data-lume-class`)

```html
<button
  data-lume="This action cannot be reversed!"
  data-lume-title="Danger"
  data-lume-direction="top"
  data-lume-class="lume-danger"
>
  Delete Database
</button>
```

---

### 2. Programmatic Control

You can manually trigger, reposition, hide, or destroy tooltips programmatically.

```javascript
import { Lume } from '@staticcanvas/lume';

// Initialize with custom options
const lume = new Lume({
  offset: 16,
  smart: true,
  className: 'my-global-theme',
});

const saveBtn = document.querySelector('#save-btn');

// Manually display tooltip on a specific element
lume.show(saveBtn);

// Recalculate position (e.g. after animation, layout shift, or dynamic content resize)
lume.reposition();

// Hide the active tooltip
lume.hide();

// Tear down all listeners, observers, and remove DOM node
lume.destroy();
```

---

### 3. Dynamic DOM & SPA Lifecycle

Lume uses `MutationObserver` to automatically observe dynamically created elements and cleans up ghost popovers when triggers are removed.

#### Dynamic Vanilla JS Insertion

```javascript
const lume = new Lume();

// Elements added dynamically are bound automatically without calling init() again
const newBtn = document.createElement('button');
newBtn.setAttribute('data-lume', 'Dynamically created action');
newBtn.textContent = 'Dynamic Button';
document.body.appendChild(newBtn);
```

#### React Integration

```jsx
import { useEffect } from 'react';
import { Lume } from '@staticcanvas/lume';
import '@staticcanvas/lume/css';

export function App() {
  useEffect(() => {
    const lume = new Lume();
    return () => {
      lume.destroy(); // Clean up listeners and observers on unmount
    };
  }, []);

  return (
    <button data-lume="Interactive button" data-lume-title="React App">
      Click Me
    </button>
  );
}
```

#### Vue 3 Integration

```vue
<script setup>
import { onMounted, onUnmounted } from 'vue';
import { Lume } from '@staticcanvas/lume';
import '@staticcanvas/lume/css';

let lumeInstance = null;

onMounted(() => {
  lumeInstance = new Lume();
});

onUnmounted(() => {
  lumeInstance?.destroy();
});
</script>

<template>
  <button data-lume="Vue 3 tooltip" data-lume-direction="right">Hover Me</button>
</template>
```

---

### 4. Theming Recipes

#### Global Custom Theme

Override CSS custom properties on `:root` or `.lume-tooltip`:

```css
:root {
  --lume-bg: #0f172a;
  --lume-text: #f8fafc;
  --lume-accent: rgba(255, 255, 255, 0.12);
  --lume-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
  --lume-radius: 12px;
  --lume-font-size: 12px;
  --lume-max-width: 320px;
}
```

#### Per-Element Themes (e.g. Danger & Success Variants)

```css
/* Danger variant */
.lume-tooltip.lume-danger {
  --lume-bg: #dc2626;
  --lume-text: #ffffff;
  --lume-accent: rgba(255, 255, 255, 0.25);
}

/* Success variant */
.lume-tooltip.lume-success {
  --lume-bg: #059669;
  --lume-text: #ffffff;
  --lume-accent: rgba(255, 255, 255, 0.25);
}
```

---

### 5. Custom Animation Recipes

#### Smooth Scale & Fade In

```css
.lume-tooltip {
  transform: scale(0.92);
  transition:
    opacity 200ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 200ms cubic-bezier(0.16, 1, 0.3, 1),
    visibility 200ms cubic-bezier(0.16, 1, 0.3, 1);
}

.lume-tooltip.lume-active {
  transform: scale(1);
}
```

#### Custom Transition Duration

```css
:root {
  --lume-transition: 280ms cubic-bezier(0.34, 1.56, 0.64, 1); /* playful bounce */
}
```

---

## **Tools**

Repository automation is stored under [`tools/`](tools/). The scripts support CI release metadata, generated badges, and repeatable repository maintenance.

### Repository metadata automation

[`tools/glmeta`](tools/glmeta/README.md) is the repository-local metadata automation suite. Its public runner calculates the next version from Conventional Commits, synchronizes `package.json` and `jsr.jsonc`, rebuilds this README's centered project header, updates the table of contents, generates marker-bounded changelog and release notes, offers a reviewed interactive commit workflow, and can optionally synchronize the GitLab project description, topics, and labels.

Preview local metadata changes without writing files:

```powershell
./tools/glmeta/run.ps1 -DryRun
```

For day-to-day work, start with the interactive command center:

```powershell
./tools/glmeta/run.ps1 menu
```

The usual repository workflow is:

1. Run `./tools/glmeta/run.ps1 doctor`, then `./tools/glmeta/run.ps1 status`, to validate the repository and see its release state.
2. Choose **Prep Release** to preview or synchronize manifests, README metadata, changelog, release notes, and `mr.md` in one reviewed workflow.
3. Choose **Conventional Commit** to select a type, scope, and exact files. glmeta suggests paths from the scope configuration, then shows the subject, extracted release note, diff totals, and patch before staging anything.
4. Use `./tools/glmeta/run.ps1 version` to explain the next version or `-glo` for enriched history. Add `-CommitScope core` for an exact scope filter.
5. Preview the complete release set with `./tools/glmeta/run.ps1 prep-release -DryRun`. Entries include a linked short commit hash and GitLab `@username` mention by default.
6. Create a CI-ignored checkpoint with `./tools/glmeta/run.ps1 -Tag -Snapshot`, then use `./tools/glmeta/run.ps1 -Tag` for atomic branch-and-tag production publication.

Use `./tools/glmeta/run.ps1 help` for the grouped manual or `./tools/glmeta/run.ps1 help CommitScope` for parameter-specific guidance. Every writing or remote workflow offers a preview path; GitLab synchronization is never enabled by the default local run.

Remote GitLab changes are opt-in and use `GITLAB_API_KEY`. Configuration, command switches, script responsibilities, and dry-run examples are documented in the [glmeta reference](tools/glmeta/README.md).

Run `./tools/glmeta/run.ps1 -Commit` to select a Conventional Commit type and scope, accept or replace the configured description, review the subject and changed files, and explicitly confirm submission.

Run `./tools/glmeta/run.ps1 -glo` for the read-only detailed Git history view with enriched one-line commits, branch and upstream state, aggregate history statistics, and current worktree details.

Run `./tools/glmeta/run.ps1 help` for the colored terminal manual or `./tools/glmeta/run.ps1 help <parameter>` for full behavior, constraints, interactions, and examples for an individual runner parameter. Direct `help.ps1` invocation remains available for reuse.

Run `./tools/glmeta/run.ps1 menu` to open the reusable interactive command center. It covers release preparation, local metadata, GitLab merge-request creation and updating, repository initialization, GitLab metadata synchronization, Conventional Commits, snapshot and production tags, Git history, and help, with workflow-specific safe defaults and command review before execution.

Use `./tools/glmeta/run.ps1 -Tag -Snapshot` for a pushed checkpoint tag ignored by CI, or `./tools/glmeta/run.ps1 -Tag` for a strict SemVer production tag that starts publishing and release pipelines. Add `-DryRun` to either command for a non-writing review.

### CI and release scripts

Run `npm run docs:serve` for local documentation development. It refreshes `docs/data/releases.json` from public GitLab Releases, rebuilds Lume, and starts Hugo with cache disabling. Set `GITLAB_API_KEY` when accessing release metadata that is not public.

| Script                                                           | Purpose                                                                                                                                    |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [`Calculate-Runtime.ps1`](tools/Calculate-Runtime.ps1)           | Calculates elapsed pipeline runtime from `CI_PIPELINE_CREATED_AT` for generated release metadata.                                          |
| [`Generate-Badge.ps1`](tools/Generate-Badge.ps1)                 | Generates flat or `for-the-badge` SVG status badges with configurable labels, colors, messages, and an optional icon.                      |
| [`Get-ReleaseDownloads.ps1`](tools/Get-ReleaseDownloads.ps1)     | Collects GitLab Releases and their generic-package files and writes the release-only download data consumed by the documentation site.     |
| [`Request-GenericPackage.ps1`](tools/Request-GenericPackage.ps1) | Resolves a GitLab generic package and returns its files with metadata and browser download URLs. It is used by `Get-ReleaseDownloads.ps1`. |

## **API Reference**

### Constructor Options

| Key                | Type                                    | Default                              | Description                                                                                          |
| :----------------- | :-------------------------------------- | :----------------------------------- | :--------------------------------------------------------------------------------------------------- |
| `selector`         | `string`                                | `"[data-lume], [data-lume-content]"` | CSS selector used to discover and bind trigger elements.                                             |
| `offset`           | `number`                                | `14`                                 | Pixel offset distance between the target element and tooltip body.                                   |
| `smart`            | `boolean`                               | `true`                               | Enables boundary collision detection and auto-direction flipping.                                    |
| `priority`         | `Array<top \| bottom \| left \| right>` | `top,bottom,right,left`              | Ordered sides used by automatic placement and smart fallback selection.                              |
| `className`        | `string`                                | `""`                                 | Additional CSS class string appended to the tooltip container.                                       |
| `align`            | `left \| center \| right`               | `center`                             | Horizontal alignment for top and bottom tooltip placement.                                           |
| `action`           | `hover \| click`                        | `hover`                              | Trigger activation model; click supports mouse, touch, and keyboard activation.                      |
| `motion`           | Preset                                  | `fade`                               | Entry motion: `fade`, `lift`, `scale`, `slide`, `pop`, `blur`, `bounce`, `swing`, `flip`, or `none`. |
| `icon`             | `string`                                | `""`                                 | Application-owned SVG URL or `info` for the outlined info icon.                                      |
| `dot`              | `string`                                | `""`                                 | Optional custom-color status dot rendered as a softened pastel indicator.                            |
| `dotPosition`      | `left \| right \| top \| bottom`        | `left`                               | Status-dot position around the tooltip shell.                                                        |
| `motionIntensity`  | `number`                                | `1`                                  | Motion strength clamped from `0` through `3`.                                                        |
| `showDelay`        | `number`                                | `0`                                  | Delay before showing, in milliseconds.                                                               |
| `hideDelay`        | `number`                                | `0`                                  | Delay before hiding, in milliseconds.                                                                |
| `allowHTML`        | `boolean`                               | `false`                              | Renders trusted `data-lume-content` as HTML.                                                         |
| `container`        | `HTMLElement`                           | `document.body`                      | Parent container to which the tooltip element is appended.                                           |
| `boundary`         | `HTMLElement`                           | `null`                               | Element whose visible bounds constrain placement.                                                    |
| `padding`          | `number`                                | `10`                                 | Minimum distance from the positioning boundary.                                                      |
| `autoInit`         | `boolean`                               | `true`                               | Executes initial DOM query and registers MutationObserver automatically.                             |
| `observeMutations` | `boolean`                               | `true`                               | Binds matching elements added after initialization.                                                  |

### Data Attributes

| Attribute             | Type                      | Default                   | Description                                                                          |
| :-------------------- | :------------------------ | :------------------------ | :----------------------------------------------------------------------------------- |
| `data-lume`           | `string`                  | `""`                      | Primary plain-text tooltip content.                                                  |
| `data-lume-content`   | `string`                  | `""`                      | Explicit content source; rendered as text with tokens unless `allowHTML` is enabled. |
| `data-lume-title`     | `string`                  | `""`                      | Optional header title text rendered inside `.lume-header`.                           |
| `data-lume-icon`      | `string`                  | `""`                      | Optional application-owned SVG URL rendered before the title.                        |
| `data-lume-align`     | `left \| center \| right` | `center`                  | Horizontal alignment for top and bottom placement.                                   |
| `data-lume-direction` | `string`                  | `"top"`                   | Preferred placement: `"auto"`, `"top"`, `"bottom"`, `"left"`, or `"right"`.          |
| `data-lume-priority`  | `string`                  | `"top,bottom,right,left"` | Comma-separated fallback order used by `auto` and smart collision handling.          |
| `data-lume-offset`    | `number`                  | `14`                      | Per-element pixel offset distance override.                                          |
| `data-lume-class`     | `string`                  | `""`                      | Per-element custom CSS class override.                                               |
| `data-lume-action`    | `hover \| click`          | `hover`                   | Per-element hover/focus or click/tap activation.                                     |
| `data-lume-motion`    | Preset                    | `fade`                    | Per-element motion override.                                                         |
| `data-lume-intensity` | `number`                  | `1`                       | Per-element motion intensity from `0` through `3`.                                   |
| `data-lume-smart`     | `boolean`                 | `true`                    | Per-element collision detection override.                                            |

### Instance Methods

| Method         | Parameters        | Return Type | Description                                                               |
| :------------- | :---------------- | :---------- | :------------------------------------------------------------------------ |
| `init()`       | None              | `void`      | Scans the container and binds matching selector elements.                 |
| `show(el)`     | `el: HTMLElement` | `void`      | Activates and positions tooltip for the given target element.             |
| `hide()`       | None              | `void`      | Hides active tooltip and unbinds scroll/resize listeners.                 |
| `reposition()` | None              | `void`      | Recalculates bounding rect coordinates and applies hardware transforms.   |
| `destroy()`    | None              | `void`      | Disconnects observers, unbinds all events, and removes tooltip DOM nodes. |

### CSS Variables

| Variable             | Default                                                                    | Description                                             |
| :------------------- | :------------------------------------------------------------------------- | :------------------------------------------------------ |
| `--lume-bg`          | `#1a1a1b`                                                                  | Background color of tooltip body and directional arrow. |
| `--lume-text`        | `#ffffff`                                                                  | Foreground text color.                                  |
| `--lume-accent`      | `rgba(255, 255, 255, 0.15)`                                                | Border color separating header from content body.       |
| `--lume-shadow`      | `0 10px 15px -3px rgba(0, 0, 0, 0.25), 0 4px 6px -2px rgba(0, 0, 0, 0.12)` | Drop shadow applied to tooltip container.               |
| `--lume-radius`      | `8px`                                                                      | Border radius of tooltip container.                     |
| `--lume-transition`  | `180ms cubic-bezier(0.4, 0, 0.2, 1)`                                       | Timing function for opacity and visibility transitions. |
| `--lume-arrow-size`  | `6px`                                                                      | Half-width dimension of directional indicator arrow.    |
| `--lume-font-family` | `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`        | Font family applied to tooltip container.               |
| `--lume-font-size`   | `13px`                                                                     | Base typography size.                                   |
| `--lume-line-height` | `1.5`                                                                      | Base line height.                                       |
| `--lume-max-width`   | `280px`                                                                    | Maximum container width before word wrapping.           |

---

### **License**

Distributed under the **MIT License**. See `LICENSE` for more information.
