---
title: FAQ
description: Answers to common questions about installation, content, positioning, motion, and integration.
eyebrow: Reference · FAQ
---

## Does Lume fetch tooltip content?

No. Lume reads content from attributes or values assigned by application code. Use `fetch`, XMLHttpRequest, or Axios before calling `show()`.

## Can content be loaded after initialization?

Yes. Update `data-lume`, `data-lume-content`, or `data-lume-title` on the trigger, then call `show(trigger)`. `MutationObserver` also binds newly added triggers automatically when `autoInit` is enabled.

## Does Lume support formatted content?

Yes. `data-lume` and `data-lume-content` support fixed tokens such as `{b}`, `{i}`, `{c}`, `{s}`, `{l}`, `{u}`, `{mark}`, `{kbd}`, and `{br}`. Raw HTML is not parsed.

Trusted application-owned HTML can be enabled with `allowHTML: true`; Lume does not sanitize it. Interactive content should use a popover or dialog.

## How does positioning work?

Lume uses the preferred direction from `data-lume-direction` or the constructor. With `smart: true`, it flips to the opposite side when the preferred side cannot contain the tooltip.

## Which motion presets are available?

`fade`, `lift`, `scale`, `slide`, `pop`, `blur`, `bounce`, `swing`, `flip`, and `none`. The stylesheet disables motion when the user prefers reduced motion.

## Can I create more than one instance?

Yes. Use different selectors, containers, or option sets. Each instance manages its own generated tooltip node and bound elements.

## Does Lume provide interactive popovers?

No. Lume provides non-interactive tooltips with `role="tooltip"`. Use a dialog or popover component for controls, links, forms, focus management, or rich application workflows. Keeping these patterns separate avoids treating interactive content as descriptive tooltip text.

## Can I use Lume with a framework?

Yes. Set `autoInit: false`, render the view, call `init()`, and call `destroy()` when the view is removed. For dynamically appended nodes, the default observer can bind matching elements.

## Does Lume support Internet Explorer?

No. Lume uses ES modules, modern DOM APIs, and CSS features that are not part of the Internet Explorer platform.
