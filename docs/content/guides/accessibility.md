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

## Lightweight formatting

`data-lume-content` supports a fixed formatting vocabulary and creates DOM nodes without parsing HTML. Raw HTML and unsupported tokens remain text. Numbered lists use `{ol}` and `{li}` tokens.

`allowHTML: true` is available for trusted, application-owned markup. It does not sanitize HTML. Keep tooltips non-interactive; use a popover or dialog for user cards containing controls, links, or focusable content.

## Interactive content

Lume tooltips are non-interactive. Do not place buttons, links, form controls, or other focusable content inside a tooltip. Use a dialog or popover component when detailed content needs focus management, keyboard navigation, dismissal controls, or pointer interaction.

## Touch and click actions

Hover is the default action for pointer hover and keyboard focus. Set `action: 'click'` or `data-lume-action="click"` when a tooltip must be opened by click or tap. Native buttons and links retain keyboard activation, Escape dismisses the tooltip, and clicking outside the trigger dismisses it. Keep the trigger itself at least 44 CSS pixels when designing touch-oriented controls.

## Focus styling

Lume does not replace trigger focus styles. Keep a visible `:focus-visible` style on custom triggers.

```css {title="src/accessibility.css"}
[data-lume]:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
```

## Release downloads

The Downloads page groups assets under a heading for each release. Release-note links include the version in their accessible name, and each asset link includes both the file name and release version. The page uses native links so keyboard users can tab through every asset without an additional interaction model.

Download cards retain a visible focus outline and a contrast change on focus. Release metadata that is unavailable during a preview build is exposed as a status message and includes a link to the GitLab releases page.

## Reference

| Behavior                   | Lume implementation                      | Configuration                           |
| -------------------------- | ---------------------------------------- | --------------------------------------- |
| Keyboard access            | Shows on focus and hides on blur.        | Use a native interactive trigger.       |
| Screen-reader relationship | Adds `aria-describedby` while visible.   | No option required.                     |
| Escape dismissal           | Hides the active tooltip.                | No option required.                     |
| Reduced motion             | Disables transform and keyframe motion.  | User agent `prefers-reduced-motion`.    |
| Untrusted content          | Renders as text; raw HTML is not parsed. | Use `data-lume` or `data-lume-content`. |
