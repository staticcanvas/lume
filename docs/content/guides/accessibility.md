---
title: Accessibility
description: Configure tooltip triggers, keyboard behavior, ARIA relationships, content safety, and reduced motion.
eyebrow: Guide · Accessibility
---

## Trigger elements

Use native interactive elements such as `button`, `a`, and form controls. They provide keyboard focus, activation semantics, and expected focus indicators without additional code.

## Tooltip relationship

When a tooltip is shown, Lume assigns one generated tooltip ID to the trigger through `aria-describedby`. The relationship is removed when the tooltip is hidden or the instance is destroyed.

## Keyboard dismissal

Pressing `Escape` hides the active tooltip and removes `aria-describedby`. Focus remains on the trigger so keyboard users can continue from the same position.

## Reduced motion

The stylesheet detects `prefers-reduced-motion: reduce`. It removes transform and keyframe motion while retaining a short opacity change to communicate visibility.

## HTML content

`data-lume-content` is HTML-capable when `allowHTML` is `true`. Do not pass untrusted server or user content to this mode. Use text content or construct a sanitized value when the source is not trusted.

```js {title="src/accessibility.js"}
const lume = new Lume({ allowHTML: false });
```

## Interactive content

Lume tooltips are non-interactive. Do not place buttons, links, form controls, or other focusable content inside a tooltip. Use a dialog or popover component when detailed content needs focus management, keyboard navigation, dismissal controls, or pointer interaction.

## Focus styling

Lume does not replace trigger focus styles. Keep a visible `:focus-visible` style on custom triggers.

```css {title="src/accessibility.css"}
[data-lume]:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
```

## Reference

| Behavior | Lume implementation | Configuration |
| --- | --- | --- |
| Keyboard access | Shows on focus and hides on blur. | Use a native interactive trigger. |
| Screen-reader relationship | Adds `aria-describedby` while visible. | No option required. |
| Escape dismissal | Hides the active tooltip. | No option required. |
| Reduced motion | Disables transform and keyframe motion. | User agent `prefers-reduced-motion`. |
| Untrusted content | Can render text without HTML parsing. | `allowHTML: false`. |
