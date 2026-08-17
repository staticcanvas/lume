<img src="https://gitlab.com/staticcanvas/lume/-/raw/develop/branding/lume-logo.svg" width="64" height="64" alt="Lume logo" />

# **@staticcanvas/lume**

[![npm-version](https://img.shields.io/npm/v/@staticcanvas/lume?style=flat-square&color=%230087af)](https://www.npmjs.com/package/@staticcanvas/lume)
[![jsr-version](https://img.shields.io/jsr/v/%40staticcanvas/lume?style=flat-square&logo=jsr&color=%230087af)](https://jsr.io/%40staticcanvas/lume)
[![codecov](https://img.shields.io/codecov/c/gl/staticcanvas/lume?branch=develop&style=flat-square&logo=codecov&color=%230087af)](https://codecov.io/gl/staticcanvas/lume)
[![npm-sizeMin](https://img.shields.io/bundlephobia/min/@staticcanvas/lume?style=flat-square&color=%230087af)](https://bundlephobia.com/package/@staticcanvas/lume)
[![npm-sizeZipped](https://img.shields.io/bundlephobia/minzip/@staticcanvas/lume?style=flat-square&color=%230087af)](https://bundlephobia.com/package/@staticcanvas/lume)
[![license](https://img.shields.io/npm/l/@staticcanvas/lume?style=flat-square&color=%230087af)](https://gitlab.com/staticcanvas/lume)

> High-performance, zero-dependency contextual tooltip engine with smart boundary collision detection, single-node DOM recycling, and mutation-aware lifecycle management.

---

100

## **Highlights**

- ⚡ **Zero Dependencies** — Pure vanilla ESM/CJS build with sub-2KB gzipped footprint.
- ♻️ **Single-Node DOM Recycling** — Reuses a single `.lume-tooltip` element to eliminate DOM bloat and thrashing.
- 🚀 **Hardware-Accelerated Positioning** — 60fps positioning powered by `translate3d(x, y, 0)`.
- 🔄 **Smart Collision Detection** — Automatically inverts direction vectors (`top`, `bottom`, `left`, `right`) when encountering viewport edges.
- 🛡️ **Mutation-Aware Lifecycle** — Automatically discovers newly inserted DOM elements and purges orphan tooltips without re-binding.
- ♿ **Accessible** — First-class keyboard focus/blur support and WAI-ARIA roles (`role="tooltip"`, `aria-hidden`).

---

## **Installation**

```bash
npm install @staticcanvas/lume
```

```bash
# Or using pnpm / yarn / bun
pnpm add @staticcanvas/lume
yarn add @staticcanvas/lume
bun add @staticcanvas/lume
```

---

## **Quick Start**

### 1. Import JavaScript and CSS

```javascript
import { Lume } from '@staticcanvas/lume';
import '@staticcanvas/lume/css';

// Automatically discovers and binds all [data-lume] elements
const lume = new Lume();
```

### 2. Add Markup

```html
<!-- Basic Tooltip -->
<button data-lume="Save your project changes">Save</button>

<!-- Tooltip with Title and Custom Direction -->
<button
  data-lume="Export your dataset as CSV, JSON, or XML."
  data-lume-title="Export Options"
  data-lume-direction="bottom"
>
  Export
</button>

<!-- Inline Help Badge -->
<span class="lume-inline" data-lume="Contextual information preview"> More Info </span>
```

---

## Declarative Data Attributes

| Attribute             | Type     | Default | Description                                                    |
| :-------------------- | :------- | :------ | :------------------------------------------------------------- |
| `data-lume`           | `string` | `""`    | Tooltip content text (or HTML string).                         |
| `data-lume-title`     | `string` | `""`    | Optional header title rendered in `.lume-header`.              |
| `data-lume-direction` | `string` | `"top"` | Preferred direction: `"top"`, `"bottom"`, `"left"`, `"right"`. |
| `data-lume-offset`    | `number` | `12`    | Distance in pixels between target element and tooltip.         |
| `data-lume-content`   | `string` | `""`    | Explicit HTML content string.                                  |
| `data-lume-class`     | `string` | `""`    | Custom CSS class modifier for per-element styling.             |

---

## Programmatic API

```javascript
import { Lume } from '@staticcanvas/lume';

const lume = new Lume({
  offset: 16, // Default pixel offset
  smart: true, // Enable collision flip
  className: 'theme', // Global custom class
});

const button = document.querySelector('#action-btn');

// Show tooltip on a specific element
lume.show(button);

// Force position recalculation (e.g. after layout changes)
lume.reposition();

// Hide active tooltip
lume.hide();

// Destroy instance and remove DOM nodes
lume.destroy();
```

---

## Framework Integration

### React

```jsx
import { useEffect } from 'react';
import { Lume } from '@staticcanvas/lume';
import '@staticcanvas/lume/css';

export function MyComponent() {
  useEffect(() => {
    const lume = new Lume();
    return () => lume.destroy();
  }, []);

  return (
    <button data-lume="Saved to cloud" data-lume-title="Status">
      Save
    </button>
  );
}
```

### Vue 3

```vue
<script setup>
import { onMounted, onUnmounted } from 'vue';
import { Lume } from '@staticcanvas/lume';
import '@staticcanvas/lume/css';

let lume;

onMounted(() => {
  lume = new Lume();
});

onUnmounted(() => {
  lume?.destroy();
});
</script>

<template>
  <button data-lume="Vue Tooltip" data-lume-direction="bottom">Hover me</button>
</template>
```

---

## Styling & CSS Variables

Easily theme tooltips using CSS custom properties:

```css
:root {
  --lume-bg: #0f172a;
  --lume-text: #f8fafc;
  --lume-accent: rgba(255, 255, 255, 0.15);
  --lume-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
  --lume-radius: 8px;
  --lume-font-size: 13px;
  --lume-max-width: 280px;
}
```

---

## Links

- 📖 **Full Documentation & Source**: [GitLab Repository](https://gitlab.com/staticcanvas/lume)
- 🐛 **Issue Tracker**: [Submit an Issue](https://gitlab.com/staticcanvas/lume/-/issues)
- 📦 **NPM Package**: [@staticcanvas/lume](https://www.npmjs.com/package/@staticcanvas/lume)

---

## License

[MIT](https://gitlab.com/staticcanvas/lume) © 2025 Garvey K. Snow
