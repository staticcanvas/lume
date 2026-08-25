---
title: HTML attributes
description: Configure tooltip content and placement directly on trigger elements.
eyebrow: Guide · Attributes
---

## Content modes

`data-lume` is the primary plain-text content attribute. Use `data-lume-content` when an explicit content value should take precedence.

```html {title="index.html"}
<button
  data-lume="Plain text content"
  data-lume-title="Title text"
  data-lume-direction="right"
  data-lume-offset="20"
>
  Hover or focus
</button>
```

```html {title="index.html"}
<span
  class="lume-inline"
  data-lume-content="Status: <strong>Connected</strong><br><small>12 ms</small>"
  data-lume-title="Service status"
>
  API status
</span>
```

The content attributes and `data-lume-title` render as text with optional Lume formatting tokens. Raw HTML is not parsed. Supported inline tokens are `{b}`, `{i}`, `{c}`, `{s}`, `{l}`, `{u}`, `{mark}`, `{kbd}`, `{ol}`, `{li}`, and `{br}`. Tooltip-native semantic tokens are `{eyebrow}`, `{p}`, `{row}`, `{label}`, `{value}`, `{chip}`, and `{foot}`. Use `{ol}{li}First{/li}{li}Second{/li}{/ol}` for a numbered list and see the [tooltip tiers guide]({{< relref "/guides/tooltip-tiers" >}}) for structured examples.

For application-owned markup, set `allowHTML: true`. This is a trusted-content mode, not an HTML sanitizer; never pass user input or unsanitized server responses to it.

## Per-instance themes

Add `data-lume-class` to append a class to the generated tooltip. The class can override any Lume CSS custom property.

```html {title="index.html"}
<button
  data-lume="This action cannot be undone."
  data-lume-title="Delete project"
  data-lume-class="lume-danger"
>
  Delete
</button>
```

See the [theme reference]({{< relref "/themes" >}}) for all twenty included variants.

## Attribute reference

| Attribute                | Type                                                                               | Default                    | Description                                                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `data-lume`              | `string`                                                                           | `''`                       | Primary tooltip content.                                                                                                  |
| `data-lume-content`      | `string`                                                                           | `''`                       | Text content override with optional Lume formatting tokens.                                                               |
| `data-lume-title`        | `string`                                                                           | `''`                       | Optional header text with Lume formatting tokens.                                                                         |
| `data-lume-icon`         | `string`                                                                           | `''`                       | Optional application-owned SVG URL or `info` for Lume's outlined circular info icon. Invalid URL schemes are ignored.     |
| `data-lume-dot`          | CSS color                                                                          | `''`                       | Optional single-color status-dot fill; the presentation softens it to a pastel indicator. Invalid CSS colors are ignored. |
| `data-lume-dot-position` | `left \| right \| top \| bottom`                                                   | `left`                     | Places the status dot around the tooltip shell.                                                                           |
| `data-lume-align`        | `left \| center \| right`                                                          | `center`                   | Horizontal alignment for top and bottom placement.                                                                        |
| `data-lume-direction`    | `auto \| top \| bottom \| left \| right`                                           | `top`                      | Preferred placement direction; `auto` chooses the side with the most available room.                                      |
| `data-lume-priority`     | Comma-separated directions                                                         | `top,bottom,right,left`    | Ordered fallback sides used when `data-lume-direction="auto"`; the first side with enough room wins.                      |
| `data-lume-offset`       | `number`                                                                           | Instance `offset`          | Per-trigger distance override.                                                                                            |
| `data-lume-class`        | `string`                                                                           | Instance `className`       | Additional tooltip class.                                                                                                 |
| `data-lume-tier`         | `minimal \| simple \| advanced`                                                    | Instance `tier`            | Selects the tooltip density tier.                                                                                         |
| `data-lume-motion`       | `fade \| lift \| scale \| slide \| pop \| blur \| bounce \| swing \| flip \| none` | Instance `motion`          | Per-trigger motion preset.                                                                                                |
| `data-lume-action`       | `hover \| click`                                                                   | Instance `action`          | Selects hover/focus or click/tap activation.                                                                              |
| `data-lume-intensity`    | `0`–`3`                                                                            | Instance `motionIntensity` | Per-trigger motion strength multiplier.                                                                                   |
| `data-lume-smart`        | `true \| false`                                                                    | Instance `smart`           | Enables or disables collision flipping for one trigger.                                                                   |
