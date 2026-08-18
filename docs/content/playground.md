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
    <label>Theme<select data-lab-theme><option value="lume-slate">Default · slate</option><option value="lume-danger">Danger</option><option value="lume-success">Success</option><option value="lume-warning">Warning</option><option value="lume-signal">Signal</option><option value="lume-glass">Glass</option><option value="lume-terminal">Terminal</option><option value="lume-outline">Outline</option><option value="lume-heat">Heat</option><option value="lume-neon">Neon</option><option value="lume-info">Info</option><option value="lume-primary">Primary</option><option value="lume-muted">Muted</option><option value="lume-light">Light</option><option value="lume-inverse">Inverse</option><option value="lume-indigo">Indigo</option><option value="lume-cyan">Cyan</option><option value="lume-teal">Teal</option><option value="lume-high-contrast">High contrast</option><option value="lume-brand">Brand</option></select></label>
    <label>Direction<select data-lab-direction><option>top</option><option>bottom</option><option>left</option><option>right</option></select></label>
    <label>Motion<select data-lab-motion><option>fade</option><option>lift</option><option>scale</option><option>slide</option><option>pop</option><option>blur</option><option>bounce</option><option>swing</option><option>flip</option><option>none</option></select></label>
    <label>Offset<input data-lab-offset type="number" min="0" max="64" value="12"></label>
    <label>Tooltip text<input data-lab-text type="text" value="The selected configuration is applied to this tooltip."></label>
    <div class="control-note">Smart collision detection remains enabled. Move the preview near a viewport edge to inspect the fallback direction.</div>
  </aside>
  <section class="playground-preview" aria-label="Live tooltip preview">
    <div class="preview-header"><span>Preview</span><span class="preview-status"><i></i> Lume instance</span></div>
    <div class="lab-stage"><button class="theme-trigger" data-lab-trigger data-lume="The selected configuration is applied to this tooltip." data-lume-title="Live combination" data-lume-class="lume-slate" data-lume-direction="top" data-lume-motion="fade" data-lume-offset="12">Hover or focus</button></div>
    <code class="lab-output" data-lab-output>.lume-slate · top · fade · 12px</code>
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
- Directions are selected through `data-lume-direction` and may flip when space is restricted.
- Motion is selected through `data-lume-motion` and honors reduced-motion preferences.
- Injected nodes are bound by `MutationObserver` without a manual `show()` call.
- The single generated `.lume-tooltip` node is reused across triggers.

## Control reference

| Control | Attribute | Values | Effect |
| --- | --- | --- | --- |
| Theme | `data-lume-class` | Twenty included theme classes | Selects the CSS token set. |
| Direction | `data-lume-direction` | `top`, `bottom`, `left`, `right` | Sets the preferred placement. |
| Motion | `data-lume-motion` | `fade`, `lift`, `scale`, `slide`, `pop`, `blur`, `bounce`, `swing`, `flip`, `none` | Selects the visual entry behavior. |
| Offset | `data-lume-offset` | `0`–`64` | Sets the target-to-tooltip distance in pixels. |
