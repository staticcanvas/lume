---
title: Get started
description: Install Lume and bind a tooltip to an HTML element.
eyebrow: First steps
---

## Install

Install version `0.3.0` from the package registry or use one of the browser/CDN endpoints below.

```bash {title="Terminal"}
npm install @staticcanvas/lume
```

```bash {title="pnpm"}
pnpm add @staticcanvas/lume@0.3.0
```

```bash {title="Bun"}
bun add @staticcanvas/lume@0.3.0
```

```html {title="Browser · jsDelivr"}
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@staticcanvas/lume@0.3.0/src/lume.css">
<script src="https://cdn.jsdelivr.net/npm/@staticcanvas/lume@0.3.0/dist/lume.js"></script>
```

```js {title="JSR"}
import { Lume } from 'jsr:@staticcanvas/lume@0.3.0';
import 'jsr:@staticcanvas/lume@0.3.0/css';
```

```js {title="src/main.js"}
import { Lume } from '@staticcanvas/lume';
import '@staticcanvas/lume/css';

const lume = new Lume();
```

Lume scans `[data-lume]` and `[data-lume-content]` elements by default. The instance also observes the document for matching nodes added after initialization.

## Add a tooltip

```html {title="index.html"}
<button
  type="button"
  data-lume="Your changes are saved automatically."
  data-lume-title="Autosave"
  data-lume-direction="bottom"
>
  Save settings
</button>
```

The element receives hover and focus listeners. The tooltip is created lazily and appended to `document.body` unless another container is configured.

## Verify the result

Use the [playground]({{< relref "/playground" >}}) to exercise the four placement directions, rich content, and dynamic DOM binding.

> **Accessibility:** Use a native interactive element or add an appropriate keyboard interaction to custom triggers. Lume binds `focus` and `blur` in addition to pointer events.

## Framework integration

Create the instance after the component mounts and call `destroy()` before unmounting.

```js {title="component lifecycle"}
const lume = new Lume({ autoInit: false });
lume.init();

// Call when the component is removed.
lume.destroy();
```

## Configuration reference

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `selector` | `string` | `[data-lume], [data-lume-content]` | CSS selector used for automatic binding. |
| `offset` | `number` | `14` | Distance in pixels from the target. |
| `smart` | `boolean` | `true` | Flip the preferred direction when space is insufficient. |
| `className` | `string` | `''` | Class appended to each generated tooltip. |
| `container` | `HTMLElement \| null` | `document.body` | Element receiving the tooltip node. |
| `autoInit` | `boolean` | `true` | Bind matching elements and observe mutations during construction. |
