---
title: Motion and accessibility
description: Configure motion presets, delays, reduced-motion behavior, and tooltip semantics.
eyebrow: Guide · Motion
---

## Motion presets

Lume assigns a motion class to the generated tooltip. Select a preset globally or per trigger.

```js {title="src/main.js"}
const lume = new Lume({
  motion: 'lift',
  showDelay: 80,
  hideDelay: 120,
});
```

```html {title="index.html"}
<button data-lume="This tooltip uses a directional slide." data-lume-motion="slide">
  Hover or focus
</button>
```

| Preset   | Class                 | Behavior                                                  |
| -------- | --------------------- | --------------------------------------------------------- |
| `fade`   | `.lume-motion-fade`   | Opacity transition.                                       |
| `lift`   | `.lume-motion-lift`   | Translates from 6 pixels below the resolved position.     |
| `scale`  | `.lume-motion-scale`  | Scales from 96% to 100%.                                  |
| `slide`  | `.lume-motion-slide`  | Translates from the resolved horizontal or vertical edge. |
| `pop`    | `.lume-motion-pop`    | Combines scale and opacity with a short overshoot.        |
| `blur`   | `.lume-motion-blur`   | Removes a small blur while increasing opacity.            |
| `bounce` | `.lume-motion-bounce` | Uses a damped vertical translation.                       |
| `swing`  | `.lume-motion-swing`  | Rotates from a small angle around the tooltip origin.     |
| `flip`   | `.lume-motion-flip`   | Rotates around the horizontal axis while entering.        |
| `none`   | `.lume-motion-none`   | Disables tooltip motion.                                  |

The presets are CSS animations. `fade`, `lift`, `scale`, and `slide` use the least expensive properties for frequent tooltip display. `blur`, `bounce`, `swing`, and `flip` are more visually involved and should be reserved for interfaces where their additional effect is useful.

## Reduced motion

The stylesheet honors `prefers-reduced-motion: reduce` and removes transform motion. Opacity remains available at a short linear duration for state visibility.

## Delays

`showDelay` and `hideDelay` are constructor options measured in milliseconds. A zero delay keeps the API synchronous, which is useful for programmatic calls and tests.

Use `motionIntensity` globally or `data-lume-intensity` per trigger to scale motion strength from `0` (no transform strength) to `3` (three times the default strength). The default is `1`.

## Accessibility behavior

When visible, Lume assigns the generated tooltip ID to the active trigger through `aria-describedby`. Pressing `Escape` hides the active tooltip and removes that relationship. Native buttons, links, and form controls remain the preferred trigger elements.

## Custom motion

Use `data-lume-class` to add a project-specific class, or override the motion variables in CSS.

```css {title="src/theme.css"}
.lume-tooltip.lume-brand-motion {
  --lume-transition: 240ms cubic-bezier(0.16, 1, 0.3, 1);
  --lume-motion-duration: 240ms;
}
```
