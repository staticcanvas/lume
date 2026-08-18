---
title: Playground
description: Configure one Lume instance and inspect themes, directions, motion, and runtime behavior.
eyebrow: Configuration playground
---

## One control surface

Use the controls to change the generated tooltip without editing markup. The preview uses the same runtime and CSS shipped with Lume.

<div class="playground-window" data-demo-runtime data-theme-lab>
  <aside class="playground-controls" aria-label="Playground controls">
    <div class="playground-controls-header"><span>Configuration</span><small>updates on input</small></div>
    <label>Source type<select data-lab-source-type><option value="browser">Browser / CDN</option><option value="esm">ESM / CDN</option><option value="npm">npm package</option><option value="jsr">JSR</option></select></label>
    <label>Tooltip title<input data-lab-title type="text" value="Live combination"></label>
    <label>Tooltip text<input data-lab-text type="text" value="The selected configuration is applied to this tooltip."></label>
    <label>Theme<select data-lab-theme><option value="lume-slate">Default · slate</option><option value="lume-danger">Danger</option><option value="lume-success">Success</option><option value="lume-warning">Warning</option><option value="lume-signal">Signal</option><option value="lume-glass">Glass</option><option value="lume-terminal">Terminal</option><option value="lume-outline">Outline</option><option value="lume-heat">Heat</option><option value="lume-neon">Neon</option><option value="lume-info">Info</option><option value="lume-primary">Primary</option><option value="lume-muted">Muted</option><option value="lume-light">Light</option><option value="lume-inverse">Inverse</option><option value="lume-indigo">Indigo</option><option value="lume-cyan">Cyan</option><option value="lume-teal">Teal</option><option value="lume-high-contrast">High contrast</option><option value="lume-brand">Brand</option></select></label>
    <label>Direction<select data-lab-direction><option>top</option><option>bottom</option><option>left</option><option>right</option></select></label>
    <label>Motion<select data-lab-motion><option>fade</option><option>lift</option><option>scale</option><option>slide</option><option>pop</option><option>blur</option><option>bounce</option><option>swing</option><option>flip</option><option>none</option></select></label>
    <label>Offset<input data-lab-offset type="number" min="0" max="64" value="55"></label>
    <label>Motion intensity<input data-lab-intensity type="number" min="0" max="3" step="0.1" value="1"></label>
    <label>Boundary padding<input data-lab-padding type="number" min="0" max="64" value="10"></label>
    <label>Show delay<input data-lab-show-delay type="number" min="0" max="2000" value="0"></label>
    <label>Hide delay<input data-lab-hide-delay type="number" min="0" max="2000" value="0"></label>
    <label class="control-check"><input data-lab-smart type="checkbox" checked> Smart collision detection</label>
    <div class="control-note">Formatting tokens: `{b}bold{/b}`, `{i}italic{/i}`, `{c}code{/c}`, `{s}small{/s}`, `{l}large{/l}`, `{u}underline{/u}`, `{mark}highlight{/mark}`, `{kbd}Ctrl+K{/kbd}`, and `{br}`.</div>
    <label class="control-check"><input data-lab-html type="checkbox"> Trusted HTML mode</label>
    <div class="control-note">Trusted HTML is application-owned markup only. Use a popover or dialog for interactive content.</div>
    <div class="control-note">Smart collision detection remains enabled. Move the preview near a viewport edge to inspect the fallback direction.</div>
  </aside>
  <section class="playground-preview" aria-label="Live tooltip preview">
    <div class="preview-header"><span>Preview</span><span class="preview-status"><i></i> Lume instance</span></div>
    <div class="lab-stage"><button class="theme-trigger" data-lab-trigger data-lume="The selected configuration is applied to this tooltip." data-lume-title="Live combination" data-lume-class="lume-slate" data-lume-direction="top" data-lume-motion="fade" data-lume-offset="55" data-lume-intensity="1">Hover or focus</button></div>
    <code class="lab-output" data-lab-output>.lume-slate · top · fade · 55px · intensity 1</code>
    <pre class="preview-source" data-lab-source-wrap><code data-lab-source class="language-html"></code></pre>
    <pre class="preview-markup"><code data-lab-markup>&lt;button data-lume data-lume-class="lume-slate" data-lume-direction="top" data-lume-motion="fade"&gt;
  Hover or focus
&lt;/button&gt;</code></pre>
  </section>
</div>

## Runtime behaviors

The same Playground window can be used to inspect the runtime contract below.

<div class="playground-surface">
  <p>Directional triggers use the selected positioning model:</p>
  <div class="demo-actions"><button class="demo-button" data-lume="Vector calculated above target element." data-lume-title="Top direction" data-lume-direction="top">Top</button><button class="demo-button" data-lume="Vector calculated below target element." data-lume-title="Bottom direction" data-lume-direction="bottom">Bottom</button><button class="demo-button" data-lume="Vector positioned to the left boundary." data-lume-title="Left direction" data-lume-direction="left">Left</button><button class="demo-button" data-lume="Vector positioned to the right boundary." data-lume-title="Right direction" data-lume-direction="right">Right</button></div>
  <p>Inline text preserves the surrounding flow: <span class="lume-inline" data-lume="Client positioning with no external dependencies." data-lume-title="Engine core">Lume tooltip engine</span> binds to standard prose.</p>
  <div class="demo-actions"><button class="button button-primary" type="button" data-add-node>Inject dynamic node</button><button class="demo-button" type="button" data-clear-nodes>Clear injected nodes</button></div>
  <div class="dynamic-shelf" data-dynamic-shelf><span class="dynamic-tag" data-lume="I was present on initial load." data-lume-title="Static node">Initial node</span></div>
</div>

## What to inspect

- Theme values are applied through `data-lume-class`.
- Tooltip title and text are written through `data-lume-title` and `data-lume` or `data-lume-content`.
- Directions are selected through `data-lume-direction` and may flip when space is restricted.
- Motion is selected through `data-lume-motion` and honors reduced-motion preferences.
- Motion intensity is selected through `data-lume-intensity` and scales the preset from `0` to `3`.
- Smart collision, boundary padding, show delay, hide delay, motion intensity, and trusted HTML use instance options or per-trigger attributes.
- Injected nodes are bound by `MutationObserver` without a manual `show()` call.
- The single generated `.lume-tooltip` node is reused across triggers.
- Source type changes generate a complete setup snippet for browser/CDN, ESM/CDN, npm, or JSR usage.

## Control reference

| Control | Attribute | Values | Effect |
| --- | --- | --- | --- |
| Theme | `data-lume-class` | Twenty included theme classes | Selects the CSS token set. |
| Tooltip title | `data-lume-title` | Text | Sets the optional heading. |
| Tooltip text | `data-lume` / `data-lume-content` | Text with Lume formatting tokens | Sets the tooltip body without parsing HTML. |
| Direction | `data-lume-direction` | `top`, `bottom`, `left`, `right` | Sets the preferred placement. |
| Motion | `data-lume-motion` | `fade`, `lift`, `scale`, `slide`, `pop`, `blur`, `bounce`, `swing`, `flip`, `none` | Selects the visual entry behavior. |
| Offset | `data-lume-offset` | `0`–`64` | Sets the target-to-tooltip distance in pixels. |
| Motion intensity | `data-lume-intensity` / `motionIntensity` | `0`–`3` | Scales the selected motion strength. |
| Trusted HTML | `allowHTML` | Disabled by default | Renders application-owned `data-lume-content` as HTML. |
| Smart collision | Instance option | Enabled or disabled | Flips the tooltip when the preferred side has insufficient space. |
| Boundary padding | Instance option | `0`–`64` | Keeps the tooltip away from the positioning boundary. |
| Show/hide delay | Instance options | `0`–`2000` milliseconds | Delays tooltip activation or dismissal. |

The generated source block includes the stylesheet link, trigger markup, Lume initialization, and the selected runtime options. Browser/CDN output is suitable for a single CodePen-style HTML example.
