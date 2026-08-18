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

By default, both attributes render as text. Set `allowHTML: true` only for trusted, application-owned markup. Do not pass user input or unsanitized server responses to HTML mode.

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

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `data-lume` | `string` | `''` | Primary tooltip content. |
| `data-lume-content` | `string` | `''` | HTML content override. |
| `data-lume-title` | `string` | `''` | Optional header text. |
| `data-lume-direction` | `top \| bottom \| left \| right` | `top` | Preferred placement direction. |
| `data-lume-offset` | `number` | Instance `offset` | Per-trigger distance override. |
| `data-lume-class` | `string` | Instance `className` | Additional tooltip class. |
| `data-lume-motion` | `fade \| lift \| scale \| slide \| pop \| blur \| bounce \| swing \| flip \| none` | Instance `motion` | Per-trigger motion preset. |
| `data-lume-intensity` | `0`–`3` | Instance `motionIntensity` | Per-trigger motion strength multiplier. |
