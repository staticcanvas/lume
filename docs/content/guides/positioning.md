---
title: Positioning and collision
description: Select a preferred placement and let Lume respond to viewport boundaries.
eyebrow: Guide · Positioning
---

## Preferred directions

Set `data-lume-direction` to `top`, `bottom`, `left`, or `right`. The runtime applies `lume-dir-*` to the reusable tooltip node after collision checks.

```html {title="index.html"}
<button data-lume="Rendered to the left of the trigger." data-lume-direction="left">
  Left placement
</button>
```

## Smart collision detection

With `smart: true`, Lume compares the target rectangle and tooltip dimensions against available viewport space. If the preferred side cannot contain the tooltip and the opposite side has more room, the direction flips. Use `data-lume-smart="false"` to keep one trigger on its preferred side.

```js {title="src/main.js"}
const lume = new Lume({
  smart: true,
  offset: 16,
});
```

Horizontal coordinates are clamped to a 10-pixel viewport inset. Vertical coordinates follow the selected direction and page scroll position.

## Positioning contract

| State | Class | Effect |
| --- | --- | --- |
| Hidden | `.lume-tooltip` | `aria-hidden="true"`, opacity 0. |
| Visible | `.lume-active` | `aria-hidden="false"`, opacity 1. |
| Top | `.lume-dir-top` | Arrow points down. |
| Bottom | `.lume-dir-bottom` | Arrow points up. |
| Left | `.lume-dir-left` | Arrow points right. |
| Right | `.lume-dir-right` | Arrow points left. |
