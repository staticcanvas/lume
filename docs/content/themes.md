---
title: Theme reference
description: CSS classes that override Lume's default custom properties.
eyebrow: Theme reference
---

## Included theme classes

Each theme uses the same Lume runtime. Apply a theme by setting `data-lume-class`; no runtime registration is required.

Every built-in theme also receives the same progressive grade: a derived panel surface, two border levels, contrast-safe secondary text, and a restrained accent hairline. The theme-specific background, foreground, accent, radius, and shadow remain unchanged.

<div class="theme-grid">
<article class="theme-card"><header><h3>Default</h3><span>slate</span></header><p>Neutral slate background with a shadow and rounded corners for the default theme.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Default global theme, set on :root" data-lume-title="Default" data-lume-class="lume-slate" data-lume-direction="top">Preview</button></div><div class="theme-code"><span>.lume-slate</span><button type="button" data-copy=".lume-tooltip.lume-slate">Copy</button></div></article>
<article class="theme-card"><header><h3>Danger</h3><span>danger</span></header><p>Red surface for destructive actions such as delete, revoke, and terminate.</p><div class="theme-stage"><button class="theme-trigger" data-lume="This action cannot be undone" data-lume-title="Delete project" data-lume-class="lume-danger" data-lume-direction="bottom">Preview</button></div><div class="theme-code"><span>.lume-danger</span><button type="button" data-copy=".lume-tooltip.lume-danger">Copy</button></div></article>
<article class="theme-card"><header><h3>Success</h3><span>success</span></header><p>Green confirmation state for saved, synced, or verified results.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Changes saved to remote" data-lume-title="Save changes" data-lume-class="lume-success" data-lume-direction="top">Preview</button></div><div class="theme-code"><span>.lume-success</span><button type="button" data-copy=".lume-tooltip.lume-success">Copy</button></div></article>
<article class="theme-card"><header><h3>Warning</h3><span>warning</span></header><p>Amber background for a limit or condition that is approaching but not failing.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Approaching rate limit" data-lume-title="Requests: 92%" data-lume-class="lume-warning" data-lume-direction="bottom">Preview</button></div><div class="theme-code"><span>.lume-warning</span><button type="button" data-copy=".lume-tooltip.lume-warning">Copy</button></div></article>
<article class="theme-card"><header><h3>Signal</h3><span>signal</span></header><p>Dark navy background with a blue border for informational status.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Served from syd1 · 12ms" data-lume-title="Edge region" data-lume-class="lume-signal" data-lume-direction="top">Preview</button></div><div class="theme-code"><span>.lume-signal</span><button type="button" data-copy=".lume-tooltip.lume-signal">Copy</button></div></article>
<article class="theme-card"><header><h3>Glass</h3><span>glass</span></header><p>Translucent and blurred for media surfaces and busy backgrounds.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Overlay-safe on any surface" data-lume-title="Preview overlay" data-lume-class="lume-glass" data-lume-direction="bottom">Preview</button></div><div class="theme-code"><span>.lume-glass</span><button type="button" data-copy=".lume-tooltip.lume-glass">Copy</button></div></article>
<article class="theme-card"><header><h3>Terminal</h3><span>terminal</span></header><p>Phosphor green, near-black, compact radius, and a short transition.</p><div class="theme-stage"><button class="theme-trigger" data-lume="status: process_running" data-lume-title="ps --status" data-lume-class="lume-terminal" data-lume-direction="top">Preview</button></div><div class="theme-code"><span>.lume-terminal</span><button type="button" data-copy=".lume-tooltip.lume-terminal">Copy</button></div></article>
<article class="theme-card"><header><h3>Outline</h3><span>outline</span></header><p>Sharp corners, no shadow, and a hairline border for dense interfaces.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Works on light surfaces too" data-lume-title="Minimal mode" data-lume-class="lume-outline" data-lume-direction="bottom">Preview</button></div><div class="theme-code"><span>.lume-outline</span><button type="button" data-copy=".lume-tooltip.lume-outline">Copy</button></div></article>
<article class="theme-card"><header><h3>Heat</h3><span>heat</span></header><p>Cold-to-hot gradient for escalating priority or urgency states.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Priority escalating — SLA in 4m" data-lume-title="Queue: critical" data-lume-class="lume-heat" data-lume-direction="top">Preview</button></div><div class="theme-code"><span>.lume-heat</span><button type="button" data-copy=".lume-tooltip.lume-heat">Copy</button></div></article>
<article class="theme-card"><header><h3>Neon</h3><span>neon</span></header><p>Violet surface for emphasis in dark interfaces.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Upgrade to unlock this view" data-lume-title="Neon theme" data-lume-class="lume-neon" data-lume-direction="bottom">Preview</button></div><div class="theme-code"><span>.lume-neon</span><button type="button" data-copy=".lume-tooltip.lume-neon">Copy</button></div></article>
<article class="theme-card"><header><h3>Info</h3><span>info</span></header><p>Blue surface for neutral notices, help text, and status details.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Additional information is available." data-lume-title="Information" data-lume-class="lume-info" data-lume-direction="top">Preview</button></div><div class="theme-code"><span>.lume-info</span><button type="button" data-copy=".lume-tooltip.lume-info">Copy</button></div></article>
<article class="theme-card"><header><h3>Primary</h3><span>primary</span></header><p>Indigo surface for primary actions and application accents.</p><div class="theme-stage"><button class="theme-trigger" data-lume="This is the primary action." data-lume-title="Primary action" data-lume-class="lume-primary" data-lume-direction="bottom">Preview</button></div><div class="theme-code"><span>.lume-primary</span><button type="button" data-copy=".lume-tooltip.lume-primary">Copy</button></div></article>
<article class="theme-card"><header><h3>Muted</h3><span>muted</span></header><p>Low-emphasis gray surface for secondary and supporting text.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Optional supporting information." data-lume-title="Secondary detail" data-lume-class="lume-muted" data-lume-direction="top">Preview</button></div><div class="theme-code"><span>.lume-muted</span><button type="button" data-copy=".lume-tooltip.lume-muted">Copy</button></div></article>
<article class="theme-card"><header><h3>Light</h3><span>light</span></header><p>Light neutral surface for interfaces with dark text and borders.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Light theme for bright interfaces." data-lume-title="Light surface" data-lume-class="lume-light" data-lume-direction="bottom">Preview</button></div><div class="theme-code"><span>.lume-light</span><button type="button" data-copy=".lume-tooltip.lume-light">Copy</button></div></article>
<article class="theme-card"><header><h3>Inverse</h3><span>inverse</span></header><p>White surface with dark text for use on dark application backgrounds.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Dark text on a white surface." data-lume-title="Inverse surface" data-lume-class="lume-inverse" data-lume-direction="top">Preview</button></div><div class="theme-code"><span>.lume-inverse</span><button type="button" data-copy=".lume-tooltip.lume-inverse">Copy</button></div></article>
<article class="theme-card"><header><h3>Indigo</h3><span>indigo</span></header><p>Deep indigo surface for product navigation and selected states.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Selected navigation item." data-lume-title="Selected" data-lume-class="lume-indigo" data-lume-direction="bottom">Preview</button></div><div class="theme-code"><span>.lume-indigo</span><button type="button" data-copy=".lume-tooltip.lume-indigo">Copy</button></div></article>
<article class="theme-card"><header><h3>Cyan</h3><span>cyan</span></header><p>Cyan surface for technical status, links, and data visualizations.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Technical status information." data-lume-title="System status" data-lume-class="lume-cyan" data-lume-direction="top">Preview</button></div><div class="theme-code"><span>.lume-cyan</span><button type="button" data-copy=".lume-tooltip.lume-cyan">Copy</button></div></article>
<article class="theme-card"><header><h3>Teal</h3><span>teal</span></header><p>Teal surface for active, connected, and in-progress states.</p><div class="theme-stage"><button class="theme-trigger" data-lume="The connection is active." data-lume-title="Connected" data-lume-class="lume-teal" data-lume-direction="bottom">Preview</button></div><div class="theme-code"><span>.lume-teal</span><button type="button" data-copy=".lume-tooltip.lume-teal">Copy</button></div></article>
<article class="theme-card"><header><h3>High contrast</h3><span>contrast</span></header><p>Black and yellow palette for maximum visual contrast.</p><div class="theme-stage"><button class="theme-trigger" data-lume="High-contrast tooltip presentation." data-lume-title="Accessibility" data-lume-class="lume-high-contrast" data-lume-direction="top">Preview</button></div><div class="theme-code"><span>.lume-high-contrast</span><button type="button" data-copy=".lume-tooltip.lume-high-contrast">Copy</button></div></article>
<article class="theme-card"><header><h3>Brand</h3><span>brand</span></header><p>Blue-green surface for product-specific interface accents.</p><div class="theme-stage"><button class="theme-trigger" data-lume="Product-specific theme example." data-lume-title="Brand theme" data-lume-class="lume-brand" data-lume-direction="bottom">Preview</button></div><div class="theme-code"><span>.lume-brand</span><button type="button" data-copy=".lume-tooltip.lume-brand">Copy</button></div></article>
</div>

## Apply a theme

Themes are CSS-only. Lume does not register themes or copy theme objects at runtime. Set tokens globally on `:root`, scope them to an application region, or apply a class to one tooltip with `data-lume-class`.

```css {title="src/theme.css"}
.lume-tooltip.lume-brand {
  --lume-bg: #12263a;
  --lume-text: #eff8ff;
  --lume-accent: rgba(119, 184, 255, 0.4);
  --lume-radius: 6px;
}
```

```html {title="index.html"}
<button data-lume="Custom theme values" data-lume-class="lume-brand">Branded tooltip</button>
```

## Theme tokens

These custom properties form the supported styling contract:

| Token                    | Controls                                                    |
| ------------------------ | ----------------------------------------------------------- |
| `--lume-bg`              | Tooltip and arrow background.                               |
| `--lume-text`            | Text color.                                                 |
| `--lume-accent`          | Header divider and accent color.                            |
| `--lume-shadow`          | Surface shadow.                                             |
| `--lume-radius`          | Corner radius.                                              |
| `--lume-transition`      | Opacity, visibility, and base transform timing.             |
| `--lume-arrow-size`      | Arrow border size.                                          |
| `--lume-font-family`     | Tooltip font family.                                        |
| `--lume-font-size`       | Base font size.                                             |
| `--lume-line-height`     | Base line height.                                           |
| `--lume-max-width`       | Maximum content width.                                      |
| `--lume-motion-duration` | Motion animation duration.                                  |
| `--lume-panel`           | Derived panel surface used by chips and structured content. |
| `--lume-border`          | Derived low-emphasis divider color.                         |
| `--lume-border-hi`       | Derived high-emphasis border color.                         |
| `--lume-muted-safe`      | Derived secondary text color for the active theme.          |
| `--lume-faint-safe`      | Derived tertiary text color for the active theme.           |
| `--lume-accent-safe`     | Derived accent text color for the active theme.             |

Keep tooltip text and background contrast accessible. For a project-specific theme, override only the tokens that need to differ and leave the remaining defaults intact.

Tooltip surfaces also constrain their width to the viewport and make unusually long content scroll within the content region. This prevents large authored values from moving the shell outside the visible area.
