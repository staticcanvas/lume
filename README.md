# Lume

> Lume is a lightweight, zero-dependency JavaScript tooltip engine providing mutation-aware DOM lifecycle management, collision detection, and hardware-accelerated positioning.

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
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@staticcanvas/lume@1.0.0/src/lume.css">
<script type="module">
  import { Lume } from 'https://cdn.jsdelivr.net/npm/@staticcanvas/lume@1.0.0/dist/lume.mjs';
  new Lume();
</script>
```

---

## Usage

### 1. Include Stylesheet

Include `lume.css` in the document head or bundle it via your CSS pipeline.

```html
<!-- index.html -->
<link rel="stylesheet" href="./node_modules/@staticcanvas/lume/src/lume.css">
```

Or in JavaScript / CSS:

```javascript
// main.js
import '@staticcanvas/lume/css';
import { Lume } from '@staticcanvas/lume';

const lume = new Lume();
```

### 2. Markup Attributes

Add `data-lume` attributes directly to HTML elements.

```html
<!-- Basic tooltip -->
<button data-lume="Save project changes">Save</button>

<!-- Tooltip with Title and Direction -->
<button 
  data-lume="Export project as CSV or JSON format." 
  data-lume-title="Export Options" 
  data-lume-direction="bottom">
  Export
</button>

<!-- Inline paragraph tooltip -->
<p>
  The system utilizes a
  <span class="lume-inline" data-lume="In-memory key-value data structure store." data-lume-direction="top">
    Redis Cache
  </span>
  to handle high throughput.
</p>
```

---

## Lifecycle and Mutation Management

Lume monitors the DOM subtree using `MutationObserver`.

■ **Dynamic Additions:** When elements matching `selector` are injected into the DOM via AJAX, client-side rendering, or framework mutations, event listeners are automatically bound.  
■ **Dynamic Removals:** If an active hovered element is deleted from the DOM, Lume dismisses the active tooltip immediately to eliminate ghost popovers.  
■ **DOM Recycling:** A single DOM container (`.lume-tooltip`) is created and repositioned across all triggers, avoiding DOM thrashing and excessive node allocation.  

---

## API Reference

### Constructor Options

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `selector` | `string` | `"[data-lume]"` | CSS selector used to discover and bind trigger elements. |
| `offset` | `number` | `12` | Pixel offset distance between the target element and tooltip body. |
| `smart` | `boolean` | `true` | Enables boundary collision detection and direction flipping. |
| `className` | `string` | `""` | Additional CSS class string appended to the tooltip container. |
| `container` | `HTMLElement` | `document.body` | Parent container to which the tooltip element is appended. |
| `autoInit` | `boolean` | `true` | Executes initial DOM query and registers MutationObserver automatically. |

### Data Attributes

| Attribute | Type | Description |
| :--- | :--- | :--- |
| `data-lume` | `string` | Primary tooltip content (supports plain text or HTML strings). |
| `data-lume-content` | `string` | Explicit HTML content override for complex markup. |
| `data-lume-title` | `string` | Optional header title text rendered inside `.lume-header`. |
| `data-lume-direction` | `string` | Preferred placement vector: `"top"`, `"bottom"`, `"left"`, `"right"`. |
| `data-lume-offset` | `number` | Per-element pixel offset override. |
| `data-lume-class` | `string` | Per-element custom CSS class override. |

### Instance Methods

| Method | Parameters | Return Type | Description |
| :--- | :--- | :--- | :--- |
| `init()` | None | `void` | Scans the container and binds matching selector elements. |
| `show(el)` | `el: HTMLElement` | `void` | Activates and positions tooltip for the given target element. |
| `hide()` | None | `void` | Hides active tooltip and unbinds scroll/resize listeners. |
| `reposition()` | None | `void` | Recalculates bounding rect coordinates and applies transforms. |
| `destroy()` | None | `void` | Disconnects observers, unbinds all events, and removes DOM nodes. |

---

## CSS Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `--lume-bg` | `#1a1a1b` | Background color of tooltip body and directional arrow. |
| `--lume-text` | `#ffffff` | Foreground text color. |
| `--lume-accent` | `rgba(255, 255, 255, 0.15)` | Border color separating header from content body. |
| `--lume-shadow` | `0 10px 15px -3px rgba(0,0,0,0.25)` | Drop shadow applied to tooltip container. |
| `--lume-radius` | `8px` | Border radius of tooltip container. |
| `--lume-transition` | `180ms cubic-bezier(0.4, 0, 0.2, 1)` | Timing function for opacity and visibility transitions. |
| `--lume-arrow-size` | `6px` | Half-width dimension of directional indicator arrow. |
| `--lume-font-size` | `13px` | Typography base size. |
| `--lume-line-height`| `1.5` | Typography line height. |
| `--lume-max-width`  | `280px` | Maximum container width before word wrapping. |

---

## License

MIT (c) 2025 Garvey K. Snow
