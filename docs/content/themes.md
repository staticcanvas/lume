---
title: Theme reference
description: CSS classes that override Lume's default custom properties.
eyebrow: Theme reference
---

## Included theme classes

The Lume stylesheet includes 40 themes. Load `@staticcanvas/lume/css` and set `data-lume-class` to the class shown on the card.

Every built-in theme also receives the same progressive grade: a derived panel surface, two border levels, contrast-safe secondary text, and a restrained accent hairline. The theme-specific background, foreground, accent, radius, and shadow remain unchanged.

### Core themes

{{< theme-gallery "core" >}}

### Light palettes

{{< theme-gallery "light" >}}

### Dark palettes

{{< theme-gallery "dark" >}}

### Vivid palettes

{{< theme-gallery "vivid" >}}

### Tonal palettes

{{< theme-gallery "tonal" >}}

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
