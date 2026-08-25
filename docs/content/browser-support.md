---
title: Browser support
description: Supported browser capabilities and fallback behavior for the Lume runtime and stylesheet.
eyebrow: Reference · Browser support
---

## Support policy

Lume targets current stable releases of Chromium-based browsers, Firefox, and Safari on desktop and mobile. The project does not provide an Internet Explorer build.

## Capability table

| Capability             | Required platform feature                      | Support target                              | Fallback                                                                |
| ---------------------- | ---------------------------------------------- | ------------------------------------------- | ----------------------------------------------------------------------- |
| Runtime                | ES modules, `HTMLElement`, DOM events          | Current Chromium, Firefox, Safari, and Edge | Use a bundler or a browser build for script delivery.                   |
| Dynamic nodes          | `MutationObserver`                             | Current evergreen browsers                  | Set `autoInit: false` and call `init()` after rendering.                |
| Positioning            | `getBoundingClientRect`, viewport measurements | Current evergreen browsers                  | No fallback required for supported targets.                             |
| Motion                 | CSS `transform`, transitions, and `@keyframes` | Current evergreen browsers                  | Use `motion: 'none'` if motion is not desired.                          |
| Reduced motion         | `prefers-reduced-motion` media feature         | Widely available browsers                   | Motion remains available if the browser does not expose the preference. |
| Lightweight formatting | DOM node creation and text nodes               | Current evergreen browsers                  | Unsupported tokens and raw HTML remain text.                            |
| Trusted HTML           | `innerHTML` when explicitly enabled            | Current evergreen browsers                  | Keep disabled for untrusted or user-supplied content.                   |

`MutationObserver` and CSS keyframes are established web platform features; verify exact engine versions against the [MDN MutationObserver compatibility table](https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver#browser_compatibility) and [MDN keyframes compatibility table](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40keyframes#browser_compatibility). The reduced-motion behavior follows the [`prefers-reduced-motion` media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion).

## Unsupported targets

Internet Explorer and browsers without ES module support are outside the support target. Applications that must support those environments need a separate transpilation and polyfill strategy; this repository does not ship that compatibility layer.
