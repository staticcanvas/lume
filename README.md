![Lume Banner](https://r2os.staticcanvas.me/logos/lume/lume-banner.svg)

[![gitlab-license](https://img.shields.io/gitlab/license/staticcanvas/lume?style=flat-square&logo=gitlab&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://gitlab.com/staticcanvas/lume)
[![gitlab-pipeline](https://img.shields.io/gitlab/pipeline-status/staticcanvas/lume?style=flat-square&logo=gitlab&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://gitlab.com/staticcanvas/lume)
[![gitlab-issues](https://img.shields.io/gitlab/issues/open/staticcanvas/lume?style=flat-square&logo=gitlab&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://gitlab.com/staticcanvas/lume)
[![npm-version](https://img.shields.io/npm/v/@staticcanvas/lume?style=flat-square&logo=npm&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://www.npmjs.com/package/@staticcanvas/lume)
[![jsr-version](https://img.shields.io/jsr/v/%40staticcanvas/lume?style=flat-square&logo=jsr&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://jsr.io/%40staticcanvas/lume)
[![codecov](https://img.shields.io/codecov/c/gl/staticcanvas/lume?branch=develop&style=flat-square&logo=codecov&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://codecov.io/gl/staticcanvas/lume)
[![jsdelivr-hitsperweek](https://img.shields.io/jsdelivr/npm/hw/@staticcanvas/lume?style=flat-square&logo=jsdelivr&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://cdn.jsdelivr.net/package/npm/@staticcanvas/lume)
[![npm-sizeMin](https://img.shields.io/bundlephobia/min/@staticcanvas/lume?style=flat-square&logo=npm&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://www.npmjs.com/package/@staticcanvas/lume)
[![npm-sizeZipped](https://img.shields.io/bundlephobia/minzip/@staticcanvas/lume?style=flat-square&logo=npm&labelColor=%231c1c1c&color=%230087af&logoColor=%23ffffff)](https://www.npmjs.com/package/@staticcanvas/lume)

> **Lume** is a lightweight, zero-dependency JavaScript tooltip engine providing mutation-aware DOM lifecycle management, collision detection, and hardware-accelerated positioning.

---

## Features

- **Ultra-Lightweight & Zero-Dependency**: Pure vanilla JavaScript with no runtime overhead.
- **Single-Node DOM Recycling**: Reuses a single `.lume-tooltip` node across all triggers to eliminate DOM bloat and thrashing.
- **Hardware-Accelerated Positioning**: Coordinates calculated using `translate3d(x, y, 0)` and `will-change`.
- **Smart Collision Detection**: Automatically flips direction (top/bottom/left/right) when viewport boundaries are reached.
- **Mutation-Aware Lifecycle**: Automatically binds dynamically inserted elements and cleans up ghost tooltips when elements are deleted.
- **Easily Themed & Animated**: Customizable with standard CSS Custom Properties and active state transitions.
- **Accessible**: Built-in keyboard navigation support (`focus`/`blur`) and ARIA roles (`role="tooltip"`, `aria-hidden`).

---

## Architecture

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

## Installation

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
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@staticcanvas/lume@0.9.0/src/lume.css" />
<script type="module">
  import { Lume } from 'https://cdn.jsdelivr.net/npm/@staticcanvas/lume@0.9.0/dist/lume.mjs';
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

## Quick Start

### 1. Include Stylesheet & JavaScript

```javascript
// main.js
import '@staticcanvas/lume/css';
import { Lume } from '@staticcanvas/lume';

// Automatically discovers and binds all [data-lume] elements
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

## Practical Examples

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

#### Custom Offset Distance

```html
<!-- Position tooltip 24px away from target instead of default 14px -->
<button data-lume="Notifications and alerts" data-lume-direction="right" data-lume-offset="24">
  Alerts
</button>
```

#### Lightweight Formatting (`data-lume-content`)

Lume parses a small formatting vocabulary into DOM nodes without parsing HTML. Supported tokens include `{b}`, `{i}`, `{c}`, `{s}`, `{l}`, `{u}`, `{mark}`, `{kbd}`, `{ol}`, `{li}`, and `{br}`. Compatible inline styles can be combined with colon-separated names, for example `{sp-blue:b:u:i}Pastel emphasis{/lme}`. Composite styles use the safe `{/lme}` terminator; unsupported styles and malformed tokens remain text.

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

For application-owned markup such as a trusted user card, pass `allowHTML: true` when creating the instance. This is an explicit trusted-content mode, not an HTML sanitizer; never pass user-supplied or unsanitized server content. Interactive cards with links or controls belong in a popover or dialog rather than a tooltip.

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

## API Reference

### Constructor Options

| Key         | Type             | Default         | Description                                                                     |
| :---------- | :--------------- | :-------------- | :------------------------------------------------------------------------------ |
| `selector`  | `string`         | `"[data-lume]"` | CSS selector used to discover and bind trigger elements.                        |
| `offset`    | `number`         | `14`            | Pixel offset distance between the target element and tooltip body.              |
| `smart`     | `boolean`        | `true`          | Enables boundary collision detection and auto-direction flipping.               |
| `className` | `string`         | `""`            | Additional CSS class string appended to the tooltip container.                  |
| `align`     | `left \| center \| right` | `center`         | Horizontal alignment for top and bottom tooltip placement.                       |
| `action`    | `hover \| click` | `hover`         | Trigger activation model; click supports mouse, touch, and keyboard activation. |
| `container` | `HTMLElement`    | `document.body` | Parent container to which the tooltip element is appended.                      |
| `autoInit`  | `boolean`        | `true`          | Executes initial DOM query and registers MutationObserver automatically.        |

### Data Attributes

| Attribute             | Type             | Default | Description                                                                       |
| :-------------------- | :--------------- | :------ | :-------------------------------------------------------------------------------- |
| `data-lume`           | `string`         | `""`    | Primary plain-text tooltip content.                                               |
| `data-lume-content`   | `string`         | `""`    | Explicit content override; rendered as text with optional Lume formatting tokens. |
| `data-lume-title`     | `string`         | `""`    | Optional header title text rendered inside `.lume-header`.                        |
| `data-lume-icon`      | `string`         | `""`    | Optional application-owned SVG URL rendered before the title.                     |
| `data-lume-align`     | `left \| center \| right` | `center` | Horizontal alignment for top and bottom placement.                         |
| `data-lume-direction` | `string`         | `"top"` | Preferred placement vector: `"top"`, `"bottom"`, `"left"`, or `"right"`.          |
| `data-lume-offset`    | `number`         | `14`    | Per-element pixel offset distance override.                                       |
| `data-lume-class`     | `string`         | `""`    | Per-element custom CSS class override.                                            |
| `data-lume-action`    | `hover \| click` | `hover` | Per-element hover/focus or click/tap activation.                                  |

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

## License

MIT © 2025 Garvey K. Snow / Staticcanvas
