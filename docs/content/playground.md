---
title: Playground
description: Configure one Lume instance and inspect themes, priority-aware placement, motion, and runtime behavior.
eyebrow: Configuration playground
---

Text mode includes a live LIRL syntax mirror: braces stay muted gray, token names use a low-contrast magenta, and the shared `lme` terminator receives a slightly stronger accent. HTML mode intentionally switches to HTML/CSS highlighting because it is a trusted markup authoring surface; LIRL is not parsed inside HTML content.

## One control surface

Use the controls to change the generated tooltip without editing markup. The preview uses the same runtime and CSS shipped with Lume.

<div class="playground-window" data-demo-runtime data-theme-lab>
  <aside class="playground-controls" aria-label="Playground controls">
    <div class="playground-controls-header"><span>Configuration</span><small>updates on input</small></div>
    <fieldset class="control-group"><legend>Trigger</legend>
    <label><span class="control-label">Source type <button class="control-info" type="button" data-lab-info="info-source" aria-expanded="false" aria-controls="info-source">i</button></span><span class="control-help" id="info-source" role="tooltip" hidden>Changes the generated setup between browser/CDN, ESM, npm, and JSR examples.</span><select data-lab-source-type><option value="browser">Browser / CDN</option><option value="esm">ESM / CDN</option><option value="npm">npm package</option><option value="jsr">JSR</option></select></label>
    <label><span class="control-label">Action <button class="control-info" type="button" data-lab-info="info-action" aria-expanded="false" aria-controls="info-action">i</button></span><span class="control-help" id="info-action" role="tooltip" hidden>Hover shows on pointer hover or focus. Click supports mouse, touch, and keyboard activation.</span><select data-lab-action><option value="hover">Hover / focus</option><option value="click">Click / tap</option></select></label>
    <label><span class="control-label">Alignment <button class="control-info" type="button" data-lab-info="info-align" aria-expanded="false" aria-controls="info-align">i</button></span><span class="control-help" id="info-align" role="tooltip" hidden>Aligns top and bottom tooltips to the left edge, center, or right edge of the trigger.</span><select data-lab-align><option>center</option><option>left</option><option>right</option></select></label>
    <label><span class="control-label">Tooltip tier <button class="control-info" type="button" data-lab-info="info-tier" aria-expanded="false" aria-controls="info-tier">i</button></span><span class="control-help" id="info-tier" role="tooltip" hidden>Selects minimal one-line, simple title/body, or advanced structured density.</span><select data-lab-tier><option value="simple">Simple</option><option value="minimal">Minimal</option><option value="advanced">Advanced</option></select></label>
    <label><span class="control-label">Theme <button class="control-info" type="button" data-lab-info="info-theme" aria-expanded="false" aria-controls="info-theme">i</button></span><span class="control-help" id="info-theme" role="tooltip" hidden>Selects the built-in color and surface treatment.</span><select data-lab-theme><option value="lume-slate">Default · slate</option><option value="lume-danger">Danger</option><option value="lume-success">Success</option><option value="lume-warning">Warning</option><option value="lume-signal">Signal</option><option value="lume-glass">Glass</option><option value="lume-terminal">Terminal</option><option value="lume-outline">Outline</option><option value="lume-heat">Heat</option><option value="lume-neon">Neon</option><option value="lume-info">Info</option><option value="lume-primary">Primary</option><option value="lume-muted">Muted</option><option value="lume-light">Light</option><option value="lume-inverse">Inverse</option><option value="lume-indigo">Indigo</option><option value="lume-cyan">Cyan</option><option value="lume-teal">Teal</option><option value="lume-high-contrast">High contrast</option><option value="lume-brand">Brand</option></select></label>
    </fieldset>
    <fieldset class="control-group"><legend>Placement and motion</legend>
    <label><span class="control-label">Direction <button class="control-info" type="button" data-lab-info="info-direction" aria-expanded="false" aria-controls="info-direction">i</button></span><span class="control-help" id="info-direction" role="tooltip" hidden>Sets the preferred side of the trigger. Auto evaluates the viewport and smart placement can use the priority order.</span><select data-lab-direction><option>auto</option><option>top</option><option>bottom</option><option>left</option><option>right</option></select></label>
    <label><span class="control-label">Priority order <button class="control-info" type="button" data-lab-info="info-priority" aria-expanded="false" aria-controls="info-priority">i</button></span><span class="control-help" id="info-priority" role="tooltip" hidden>Comma-separated fallback sides used by auto placement and when a fixed side cannot contain the tooltip.</span><input data-lab-priority type="text" value="top,left,bottom,right" spellcheck="false"></label>
    <label><span class="control-label">Motion <button class="control-info" type="button" data-lab-info="info-motion" aria-expanded="false" aria-controls="info-motion">i</button></span><span class="control-help" id="info-motion" role="tooltip" hidden>Selects the entry animation. None disables motion.</span><select data-lab-motion><option>fade</option><option>lift</option><option>scale</option><option>slide</option><option>pop</option><option>blur</option><option>bounce</option><option>swing</option><option>flip</option><option>none</option></select></label>
    <label><span class="control-label">Offset <button class="control-info" type="button" data-lab-info="info-offset" aria-expanded="false" aria-controls="info-offset">i</button></span><span class="control-help" id="info-offset" role="tooltip" hidden>Distance in pixels between the trigger and tooltip.</span><input data-lab-offset type="number" min="0" max="64" value="14"></label>
    <label><span class="control-label">Motion intensity <button class="control-info" type="button" data-lab-info="info-intensity" aria-expanded="false" aria-controls="info-intensity">i</button></span><span class="control-help" id="info-intensity" role="tooltip" hidden>Scales the selected animation from 0, disabled, to 3, strongest.</span><input data-lab-intensity type="number" min="0" max="3" step="0.1" value="1"></label>
    <label><span class="control-label">Boundary padding <button class="control-info" type="button" data-lab-info="info-padding" aria-expanded="false" aria-controls="info-padding">i</button></span><span class="control-help" id="info-padding" role="tooltip" hidden>Minimum distance in pixels from the viewport or configured boundary.</span><input data-lab-padding type="number" min="0" max="64" value="10"></label>
    <label><span class="control-label">Show delay <button class="control-info" type="button" data-lab-info="info-show-delay" aria-expanded="false" aria-controls="info-show-delay">i</button></span><span class="control-help" id="info-show-delay" role="tooltip" hidden>Milliseconds to wait after hover or focus before showing the tooltip.</span><input data-lab-show-delay type="number" min="0" max="2000" value="0"></label>
    <label><span class="control-label">Hide delay <button class="control-info" type="button" data-lab-info="info-hide-delay" aria-expanded="false" aria-controls="info-hide-delay">i</button></span><span class="control-help" id="info-hide-delay" role="tooltip" hidden>Milliseconds to keep the tooltip visible after hover and focus end.</span><input data-lab-hide-delay type="number" min="0" max="2000" value="0"></label>
    <label><span class="control-label">Icon URL <button class="control-info" type="button" data-lab-info="info-icon" aria-expanded="false" aria-controls="info-icon">i</button></span><span class="control-help" id="info-icon" role="tooltip" hidden>Optional application-owned SVG URL displayed before the title.</span><input data-lab-icon type="url" placeholder="https://example.com/info.svg"></label>
    </fieldset>
    <fieldset class="control-group"><legend>Integration</legend>
    <label><span class="control-label">Global class</span><input data-lab-class type="text" placeholder="my-tooltip-theme"></label>
    <label><span class="control-label">Selector</span><input data-lab-selector type="text" value="[data-lume], [data-lume-content]"></label>
    <label><span class="control-label">Container</span><select data-lab-container><option value="body">document.body</option><option value="preview">Preview surface</option></select></label>
    <label><span class="control-label">Boundary</span><select data-lab-boundary><option value="viewport">Viewport</option><option value="preview">Preview surface</option></select></label>
    </fieldset>
    <fieldset class="control-group"><legend>Runtime</legend>
    <div class="control-check"><label><input data-lab-smart type="checkbox" checked> Smart collision detection</label><button class="control-info" type="button" data-lab-info="info-smart" aria-expanded="false" aria-controls="info-smart">i</button><span class="control-help" id="info-smart" role="tooltip" hidden>Evaluates the complete tooltip rectangle and selects a fitting priority fallback before clamping coordinates.</span></div>
    <div class="control-check"><label><input data-lab-auto-init type="checkbox" checked> Auto initialize</label></div>
    <div class="control-check"><label><input data-lab-observe type="checkbox" checked> Observe mutations</label></div>
    <div class="control-check"><label><input data-lab-metrics type="checkbox"> Metrics</label><button class="control-info" type="button" data-lab-info="info-metrics" aria-expanded="false" aria-controls="info-metrics">i</button><span class="control-help" id="info-metrics" role="tooltip" hidden>Loads the optional metrics controller and displays runtime counts and timing data below.</span></div>
    <div class="control-check"><label><input data-lab-debug type="checkbox"> Debug</label><button class="control-info" type="button" data-lab-info="info-debug" aria-expanded="false" aria-controls="info-debug">i</button><span class="control-help" id="info-debug" role="tooltip" hidden>Loads the optional Logcad-backed debug controller and writes lifecycle events to the browser console.</span></div>
    <div class="control-check"><label><input data-lab-html type="checkbox"> Trusted HTML mode</label><button class="control-info" type="button" data-lab-info="info-html" aria-expanded="false" aria-controls="info-html">i</button><span class="control-help" id="info-html" role="tooltip" hidden>Renders application-owned HTML through allowHTML. Never use it for untrusted input.</span></div>
    <div class="control-note">Trusted HTML is application-owned markup only. Use a popover or dialog for interactive content.</div>
    <div class="control-note">Smart collision detection remains enabled. Move the preview near a viewport edge to inspect the fallback direction.</div>
    </fieldset>
    <fieldset class="control-group control-group-content"><legend>Tooltip content</legend>
    <label data-lab-title-field><span class="control-label">Tooltip title <button class="control-info" type="button" data-lab-info="info-title" aria-expanded="false" aria-controls="info-title">i</button></span><span class="control-help" id="info-title" role="tooltip" hidden>Optional heading displayed above the tooltip body. Lume formatting tokens are parsed here too. HTML mode uses the description as the complete tooltip.</span><textarea data-lab-title rows="2">Live combination</textarea></label>
    <div class="content-editor-field"><span class="control-label">Tooltip description <button class="control-info" type="button" data-lab-info="info-text" aria-expanded="false" aria-controls="info-text">i</button></span><span class="control-help" id="info-text" role="tooltip" hidden>Body text supports Lume formatting tokens. HTML is only rendered when trusted HTML mode is enabled.</span><div class="content-mode-switch" role="group" aria-label="Tooltip description mode"><span class="format-toolbar-label">Description mode</span><button type="button" data-lab-content-mode="text" aria-pressed="true">Text</button><button type="button" data-lab-content-mode="html" aria-pressed="false">HTML</button></div><p class="html-mode-advisory" data-lab-html-note hidden><strong>Trusted HTML must be enabled.</strong> HTML mode uses <code>allowHTML: true</code> for application-owned markup. Do not use it with untrusted input.</p><div class="format-toolbar" role="toolbar" aria-label="Format selected tooltip text"><span class="format-toolbar-label">Wrap selection</span><button type="button" data-format-wrap="b" aria-label="Wrap with bold token"><strong>B</strong></button><button type="button" data-format-wrap="i" aria-label="Wrap with italic token"><em>I</em></button><button type="button" data-format-wrap="c" aria-label="Wrap with code token">Code</button><button type="button" data-format-wrap="s" aria-label="Wrap with small-text token">Small</button><button type="button" data-format-wrap="l" aria-label="Wrap with large-text token">Large</button><button type="button" data-format-wrap="u" aria-label="Wrap with underline token"><u>U</u></button><button type="button" data-format-wrap="mark" aria-label="Wrap with highlight token">Mark</button><button type="button" data-format-wrap="kbd" aria-label="Wrap with keyboard token">Kbd</button><button type="button" data-format-wrap="b:i:u" data-format-close="lme" aria-label="Wrap with bold, italic, and underline tokens">B/I/U</button></div><div class="content-editor-grid"><div class="content-editor-pane"><span class="editor-label" data-lab-content-label>Text content</span><div class="syntax-editor" data-syntax-editor="html"><pre aria-hidden="true"><code data-lab-html-highlight></code></pre><textarea data-lab-text rows="5">The selected configuration is applied to this tooltip.</textarea></div></div><div class="content-editor-pane content-editor-css" data-lab-html-css-pane hidden><span class="editor-label">Tooltip CSS</span><div class="syntax-editor" data-syntax-editor="css"><pre aria-hidden="true"><code data-lab-css-highlight></code></pre><textarea data-lab-html-css rows="5">.user-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 220px;
  padding: 12px;
  font-family: inherit;
}
.user-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
}
.user-avatar {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--accent, #57e6aa);
  color: #06150e;
  font-weight: 700;
  font-size: 11px;
}
.user-details {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}
.user-name {
  font-size: 13px;
  color: var(--lume-text, inherit);
}
.user-handle {
  font-size: 11px;
  color: var(--muted, #8a99aa);
}
.user-badge {
  margin-left: auto;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--accent-soft, rgba(87, 230, 170, 0.12));
  border: 1px solid var(--accent, #57e6aa);
  color: var(--accent, #57e6aa);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.05em;
}
.user-bio {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--muted, #8a99aa);
}
.user-stats {
  display: flex;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 1px solid var(--line, rgba(255, 255, 255, 0.1));
}
.user-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.stat-num {
  font-size: 12px;
  font-weight: 700;
  color: var(--lume-text, inherit);
}
.stat-lbl {
  font-size: 9px;
  text-transform: uppercase;
  color: var(--faint, #566575);
}</textarea></div></div></div></div>
    <div class="control-note" data-format-notes>Formatting tokens: `{b}bold{/lme}`, `{i}italic{/lme}`, `{c}code{/lme}`, `{s}small{/lme}`, `{l}large{/lme}`, `{u}underline{/lme}`, `{mark}highlight{/lme}`, `{kbd}Ctrl+K{/lme}`, `{ul}{li}first{/lme}{/lme}`, `{ol}{li}first{/lme}{/lme}`, and `{br}`. Combine inline styles with `{sp-blue:b:u:i}pastel emphasis{/lme}`.</div><div class="control-note" data-format-notes><strong>LIRL</strong> (Lume Intermediate Representation Language) uses a shared <code>{/lme}</code> terminator for toolbar formatting groups. Lists support LIRL `{ol}{li}item{/lme}{/lme}` and legacy `{ol}{li}item{/li}{/ol}` forms. The toolbar writes the current LIRL syntax; legacy matching closers remain supported for existing content.</div>
    <div class="format-toolbar format-toolbar-list" role="toolbar" aria-label="Insert list and line-break tokens"><span class="format-toolbar-label">Lists and breaks</span><button type="button" data-format-wrap="br" aria-label="Insert line break token">Br</button><button type="button" data-format-wrap="ul" aria-label="Wrap with unordered list token">UL</button><button type="button" data-format-wrap="ol" aria-label="Wrap with ordered list token">OL</button><button type="button" data-format-wrap="li" aria-label="Wrap with list item token">LI</button></div>
    <div class="format-example" data-lab-format-example-container><span class="editor-label">Current content preview</span><div class="format-example-preview" data-lab-format-example aria-live="polite">The selected configuration is applied to this tooltip.</div></div>
    </fieldset>
  </aside>
  <section class="playground-preview" aria-label="Live tooltip preview">
    <div class="preview-header"><span>Preview</span><span class="preview-status"><i></i> <span data-lab-preview-status>Lume instance · text</span></span><button class="playground-pin" type="button" data-lab-persistent aria-pressed="false">Show tooltip</button><button class="playground-fullscreen" type="button" data-lab-fullscreen aria-pressed="false">Fullscreen</button></div>
    <div class="lab-stage preview-gallery" aria-label="Tooltip trigger gallery">
      <button class="theme-trigger" data-lab-trigger data-lume="The selected configuration is applied to this tooltip." data-lume-title="Button trigger" data-lume-tier="simple" data-lume-class="lume-slate" data-lume-direction="top" data-lume-motion="fade" data-lume-offset="14" data-lume-intensity="1">Button</button>
      <button class="preview-info-trigger" data-lab-trigger data-lume="Compact informational trigger." data-lume-title="Info trigger" aria-label="Information">i</button>
      <button class="preview-swatch-trigger" data-lab-trigger data-lume="A compact color swatch can expose a theme or status label." data-lume-title="Color status" aria-label="Color status"><span aria-hidden="true"></span></button>
      <a class="preview-text-trigger" data-lab-trigger href="#preview-gallery" data-lume="Text links can carry supporting context without changing the destination." data-lume-title="Text trigger">Text link</a>
      <button class="preview-icon-trigger" data-lab-trigger data-lume="Icon-like controls should include an accessible name." data-lume-title="Icon trigger" aria-label="More information">?</button>
      <span class="preview-reference" aria-label="Reference element without tooltip">Reference</span>
    </div>
  </section>
  <section class="playground-code" aria-label="Generated Lume code">
    <code class="lab-output" data-lab-output>.lume-slate · top · fade · hover · 14px · intensity 1</code>
    <pre class="lab-metrics" data-lab-metrics-output aria-live="polite" hidden></pre>
    <pre class="preview-source" data-lab-source-wrap><code data-lab-source class="language-html"></code></pre>
  </section>
  <div class="playground-actions"><button class="button button-secondary" type="button" data-lab-reset>Reset configuration</button></div>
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
- The Flip showcase opts out of smart collision so its perspective motion remains above the trigger; the live preview checkbox lets you inspect both behaviors.
- Motion is selected through `data-lume-motion` and honors reduced-motion preferences.
- Motion intensity is selected through `data-lume-intensity` and scales the preset from `0` to `3`.
- Smart collision, boundary padding, show delay, hide delay, motion intensity, and trusted HTML use instance options or per-trigger attributes.
- Injected nodes are bound by `MutationObserver` without a manual `show()` call.
- The single generated `.lume-tooltip` node is reused across triggers.
- Selector, global class, icon URL, container, boundary, auto-init, and mutation-observer settings are included in the generated configuration snippet.
- Source type changes generate a complete setup snippet for browser/CDN, ESM/CDN, npm, or JSR usage.
- HTML mode enables `allowHTML`, uses `data-lume-content`, and exposes the authored CSS in the live preview and generated source.
- The preview status reports whether the live tooltip is using text content or trusted HTML with `allowHTML` enabled.
- Use Show tooltip to pin the current tooltip to the preview while editing; Hide tooltip releases the pinned state.
- HTML mode hides the title editor, omits `data-lume-title`, and resets the tooltip container padding before applying authored CSS.
- Runtime controls are applied to the live instance; selector changes are validated before rebinding, and mutation observation is started or stopped with its checkbox.
- Metrics loads `lume-metrics` on demand and shows counters, timings, active state, and trigger counts below the status line.
- Debug loads `lume-debug` on demand and sends Playground lifecycle messages through Logcad; open the browser console to inspect them.
- The trigger gallery includes button, info, color swatch, text-link, icon-like, and reference states; only the first five are tooltip triggers.
- Hover/focus is the default action. Click/tap mode is available for touch-friendly previews and remains dismissible with Escape or an outside click.

## Control reference

| Control                     | Attribute                                 | Values                                                                             | Effect                                                                                              |
| --------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Theme                       | `data-lume-class`                         | Twenty included theme classes                                                      | Selects the CSS token set.                                                                          |
| Action                      | `data-lume-action` / `action`             | `hover`, `click`                                                                   | Selects hover/focus or click/tap activation.                                                        |
| Tooltip title               | `data-lume-title`                         | Text                                                                               | Sets the optional heading.                                                                          |
| Tooltip text                | `data-lume` / `data-lume-content`         | Text with Lume formatting tokens                                                   | Sets the tooltip body without parsing HTML.                                                         |
| Formatting toolbar          | Text selection                            | Supported wrapper buttons                                                          | Inserts a safe formatting wrapper around selected title or description text.                        |
| Description mode            | Text or HTML                              | `Text`, `HTML`                                                                     | Selects token-parsed text editing or trusted HTML editing.                                          |
| HTML/CSS editor             | HTML mode                                 | HTML and CSS source                                                                | Provides syntax-highlighted, two-column HTML and CSS editing for application-owned tooltip content. |
| Direction                   | `data-lume-direction`                     | `top`, `bottom`, `left`, `right`                                                   | Sets the preferred placement.                                                                       |
| Alignment                   | `data-lume-align` / `align`               | `left`, `center`, `right`                                                          | Aligns top or bottom tooltips with the trigger edge.                                                |
| Motion                      | `data-lume-motion`                        | `fade`, `lift`, `scale`, `slide`, `pop`, `blur`, `bounce`, `swing`, `flip`, `none` | Selects the visual entry behavior.                                                                  |
| Offset                      | `data-lume-offset`                        | `0`–`64`                                                                           | Sets the target-to-tooltip distance in pixels.                                                      |
| Motion intensity            | `data-lume-intensity` / `motionIntensity` | `0`–`3`                                                                            | Scales the selected motion strength.                                                                |
| Trusted HTML                | `allowHTML`                               | Disabled by default                                                                | Renders application-owned `data-lume-content` as HTML.                                              |
| Icon                        | `icon` / `data-lume-icon`                 | Empty                                                                              | Adds an application-owned SVG before the title.                                                     |
| Global class                | `className`                               | Empty                                                                              | Adds a class to generated tooltips.                                                                 |
| Selector                    | `selector`                                | `[data-lume], [data-lume-content]`                                                 | Selects automatically bound elements.                                                               |
| Smart collision             | Instance option                           | Enabled or disabled                                                                | Flips the tooltip when the preferred side has insufficient space.                                   |
| Per-trigger smart collision | `data-lume-smart`                         | `true`, `false`                                                                    | Overrides collision flipping for one trigger.                                                       |
| Boundary padding            | Instance option                           | `0`–`64`                                                                           | Keeps the tooltip away from the positioning boundary.                                               |
| Container                   | Instance option                           | `document.body` or preview                                                         | Selects the tooltip parent and coordinate system.                                                   |
| Boundary                    | Instance option                           | Viewport or preview                                                                | Selects the collision boundary.                                                                     |
| Show/hide delay             | Instance options                          | `0`–`2000` milliseconds                                                            | Delays tooltip activation or dismissal.                                                             |
| Lifecycle                   | `autoInit`, `observeMutations`            | Enabled                                                                            | Controls automatic binding and dynamic-node observation.                                            |

The generated source block includes the stylesheet link, trigger markup, Lume initialization, and the selected runtime options. Browser/CDN output is suitable for a single CodePen-style HTML example.
