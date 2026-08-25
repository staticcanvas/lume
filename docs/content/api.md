---
title: API reference
description: Runtime options, HTML attributes, methods, and CSS custom properties for the current Lume release.
eyebrow: Reference
---

## Constructor

```js {title="src/main.js"}
const lume = new Lume(options);
```

The constructor creates a reusable tooltip manager. With `autoInit: true`, it immediately scans the document and starts a mutation observer.

## Package exports

The npm package exposes the `Lume` class through ESM, CommonJS, browser, and JSR entrypoints. The stylesheet is available through the `./css` subpath.

### ESM

```js {title="src/main.js"}
import Lume, { Lume as NamedLume } from '@staticcanvas/lume';
import '@staticcanvas/lume/css';

const lume = new NamedLume();
```

The package `import` condition resolves to `dist/lume.mjs`. Both the default and named class exports are available.

### CommonJS

```js {title="server.cjs"}
const lumeModule = require('@staticcanvas/lume');
const lume = new lumeModule.Lume();
```

The `require` condition resolves to `dist/lume.cjs`. CommonJS usage must run in a browser-like environment with `document` and `window` available before automatic initialization.

### Browser and CDN

```html {title="index.html"}
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@staticcanvas/lume@0.25.0/src/lume.css" />
<script src="https://cdn.jsdelivr.net/npm/@staticcanvas/lume@0.25.0/dist/lume.js"></script>
<script>
  const lume = new window.Lume();
</script>
```

The browser build attaches `Lume` to `window` and is exposed through the package `browser` condition.

### Optional metrics and debugging

The core bundle remains unchanged. Install or load the optional tools only when you need diagnostics:

```js {title="src/dev-tools.js"}
import { Lume } from '@staticcanvas/lume';
import { createLumeMetrics } from '@staticcanvas/lume/metrics';
import { createLumeDebug } from '@staticcanvas/lume/debug';

const lume = new Lume();
const metrics = createLumeMetrics(lume);
const debug = createLumeDebug(lume, { trace: false });

console.table(metrics.snapshot());
// metrics.dispose();
// debug.dispose();
```

`lume-metrics` reports show requests, activations, hides, updates, repositions, average and maximum timing, active state, trigger count, and direction/motion totals. `lume-debug` sends lifecycle messages through [`@staticcanvas/logcad`](https://www.npmjs.com/package/@staticcanvas/logcad) v0.6 or later, including resolved coordinates and tooltip direction. Both controllers can be detached without destroying the Lume instance.

### JSR

```js {title="src/main.ts"}
import { Lume } from 'jsr:@staticcanvas/lume';

const lume = new Lume();
```

JSR resolves the source export declared in `jsr.jsonc`.

| Export path                  | Environment              | File                  | Purpose                                          |
| ---------------------------- | ------------------------ | --------------------- | ------------------------------------------------ |
| `@staticcanvas/lume`         | ESM                      | `dist/lume.mjs`       | Default package import.                          |
| `@staticcanvas/lume`         | CommonJS                 | `dist/lume.cjs`       | `require()` entrypoint.                          |
| `@staticcanvas/lume`         | Browser                  | `dist/lume.js`        | UMD browser build and `window.Lume`.             |
| `@staticcanvas/lume/css`     | ESM tooling              | `src/lume.css`        | Base tooltip stylesheet.                         |
| `jsr:@staticcanvas/lume`     | Deno / JSR               | `src/lume.js`         | JSR source export.                               |
| `@staticcanvas/lume/metrics` | ESM / CommonJS / browser | `dist/lume-metrics.*` | Optional performance and lifecycle measurements. |
| `@staticcanvas/lume/debug`   | ESM / CommonJS / browser | `dist/lume-debug.*`   | Optional Logcad-powered lifecycle diagnostics.   |

## Options

| Property           | Type                                                                               | Default                              | Description                                                                                           |
| ------------------ | ---------------------------------------------------------------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `selector`         | `string`                                                                           | `'[data-lume], [data-lume-content]'` | Selector used to discover trigger elements.                                                           |
| `offset`           | `number`                                                                           | `14`                                 | Pixel distance between target and tooltip.                                                            |
| `smart`            | `boolean`                                                                          | `true`                               | Select a fitting fallback before clamping coordinates to the boundary.                                |
| `priority`         | `Array<top \| bottom \| left \| right>`                                            | `top,bottom,right,left`              | Ordered sides used by automatic placement and smart fallback selection.                               |
| `className`        | `string`                                                                           | `''`                                 | Class appended to the generated tooltip.                                                              |
| `tier`             | `minimal \| simple \| advanced`                                                    | `simple`                             | Tooltip density and semantic layout tier.                                                             |
| `motion`           | `fade \| lift \| scale \| slide \| pop \| blur \| bounce \| swing \| flip \| none` | `fade`                               | Visual motion preset.                                                                                 |
| `icon`             | `string`                                                                           | `''`                                 | Optional application-owned SVG URL or `info` for the outlined circular info icon.                     |
| `dot`              | `string`                                                                           | `''`                                 | Optional CSS color for a circular status dot.                                                         |
| `dotPosition`      | `left \| right \| top \| bottom`                                                   | `left`                               | Position of the status dot.                                                                           |
| `align`            | `left \| center \| right`                                                          | `center`                             | Horizontal alignment for top and bottom placement.                                                    |
| `action`           | `hover \| click`                                                                   | `hover`                              | Trigger activation model; click supports mouse, touch, and keyboard activation.                       |
| `motionIntensity`  | `number`                                                                           | `1`                                  | Motion strength multiplier, clamped from `0` to `3`.                                                  |
| `allowHTML`        | `boolean`                                                                          | `false`                              | Render trusted `data-lume-content` as HTML when explicitly enabled.                                   |
| `showDelay`        | `number`                                                                           | `0`                                  | Milliseconds before showing.                                                                          |
| `hideDelay`        | `number`                                                                           | `0`                                  | Milliseconds before hiding.                                                                           |
| `container`        | `HTMLElement \| null`                                                              | `null`                               | Parent for the tooltip node; `document.body` when null.                                               |
| `boundary`         | `HTMLElement \| null`                                                              | `null`                               | Element whose visible bounds constrain tooltip placement.                                             |
| `padding`          | `number`                                                                           | `10`                                 | Minimum distance from the positioning boundary.                                                       |
| `autoInit`         | `boolean`                                                                          | `true`                               | Automatically call `init()` and observe DOM mutations.                                                |
| `observeMutations` | `boolean`                                                                          | `true`                               | Bind matching elements added after initialization; disable for large or externally managed DOM trees. |

## Methods

| Method                    | Parameters                                | Returns | Description                                                         |
| ------------------------- | ----------------------------------------- | ------- | ------------------------------------------------------------------- |
| `init()`                  | none                                      | `void`  | Scan the document and bind matching elements.                       |
| `show(element)`           | `HTMLElement`                             | `void`  | Populate, activate, and position the tooltip for an element.        |
| `update(element, values)` | `HTMLElement, Partial<LumeElementConfig>` | `void`  | Update data attributes and refresh the tooltip when it is active.   |
| `hide()`                  | none                                      | `void`  | Hide the active tooltip and remove viewport listeners.              |
| `reposition()`            | none                                      | `void`  | Recalculate the active tooltip coordinates.                         |
| `destroy()`               | none                                      | `void`  | Disconnect observers, remove listeners and remove the tooltip node. |

## CSS custom properties

| Property             | Default                                 | Description                        |
| -------------------- | --------------------------------------- | ---------------------------------- |
| `--lume-bg`          | `#1a1a1b`                               | Tooltip background.                |
| `--lume-text`        | `#ffffff`                               | Tooltip foreground.                |
| `--lume-accent`      | `rgba(255,255,255,.15)`                 | Header divider and theme accent.   |
| `--lume-shadow`      | `0 10px 15px -3px rgba(0,0,0,.25), ...` | Tooltip shadow.                    |
| `--lume-radius`      | `8px`                                   | Container corner radius.           |
| `--lume-transition`  | `180ms cubic-bezier(.4,0,.2,1)`         | Opacity and visibility transition. |
| `--lume-arrow-size`  | `6px`                                   | Directional arrow border size.     |
| `--lume-font-family` | System sans stack                       | Tooltip font family.               |
| `--lume-font-size`   | `13px`                                  | Tooltip base font size.            |
| `--lume-line-height` | `1.5`                                   | Tooltip line height.               |
| `--lume-max-width`   | `280px`                                 | Maximum tooltip width.             |

## Generated DOM

```html {title="Generated tooltip"}
<div class="lume-tooltip lume-active lume-dir-top" role="tooltip" aria-hidden="false">
  <div class="lume-header">Title</div>
  <div class="lume-content">Content</div>
  <div class="lume-arrow"></div>
</div>
```

## TypeScript

The package exposes `LumeOptions`, `LumeElementConfig`, and the `Lume` class from `src/lume.d.ts`.

## Boundary and dynamic content examples

Use `boundary` and `padding` when a tooltip must stay inside a panel, drawer, or scrolling region. Set `container` to the same positioned element when the tooltip should use that element's coordinate system.

```js {title="src/panel.js"}
const panel = document.querySelector('.settings-panel');
const lume = new Lume({
  container: panel,
  boundary: panel,
  padding: 16,
});
```

Update content loaded by the application without manually hiding and showing the tooltip:

```js {title="src/status.js"}
const trigger = document.querySelector('[data-status-help]');
const lume = new Lume();

const response = await fetch('/api/status');
const status = await response.json();
lume.update(trigger, {
  title: status.label,
  content: status.description,
});
```

Set `observeMutations: false` when the application manages initialization explicitly or when observing a large DOM tree is unnecessary.
