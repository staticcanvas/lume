---
title: Content formatting
description: Format tooltip titles and descriptions with safe brace tokens or explicitly trusted HTML.
eyebrow: Guide · Formatting
---

## Brace tokens

Use the same token syntax in `data-lume`, `data-lume-content`, and `data-lume-title`. Lume creates DOM nodes for supported tokens without evaluating the value as HTML.

The complete LIRL vocabulary includes inline styles (`b`, `i`, `c`, `s`, `l`, `u`, `mark`, `kbd`), line breaks (`br`), lists (`ul`, `ol`, `li`), semantic structures (`eyebrow`, `p`, `row`, `label`, `value`, `chip`, `foot`), and emphasis callouts (`emp`). `{emp}Important notes and feature context use a square marker.{/lme}` creates a compact, theme-aware callout.

Unordered and ordered lists include a deliberate left inset so their markers and content remain readable inside the tooltip shell.

```html {title="index.html"}
<button
  data-lume="Press {kbd}Ctrl+K{/kbd} to open {b}search{/b}.{br}{c}safe text{/c}"
  data-lume-title="{mark}Keyboard help{/mark}"
>
  Help
</button>
```

### Token preview

Focus or hover the trigger to see every supported token in one tooltip. The explanation text is formatted by Lume, so the example is also a live reference for the syntax.

```html {title="format-preview.html"}
<button
  data-lume-title="{b}Formatting token preview{/b}"
  data-lume="{b}Bold{/b} uses {b}...{/b} and creates strong text.{br}{i}Italic{/i} uses {i}...{/i} and creates emphasis.{br}{c}Code{/c} uses {c}...{/c}; {s}small{/s} uses {s}...{/s}; {l}large{/l} uses {l}...{/l}.{br}{u}Underline{/u} uses {u}...{/u}; {mark}highlight{/mark} uses {mark}...{/mark}; {kbd}Ctrl+K{/kbd} uses {kbd}...{/kbd}.{br}{ol}{li}{b}First item{/b} uses {ol} and {li}.{/li}{li}{i}Second item{/i} remains inside the numbered list.{/li}{/ol}{br}{br}The {br} token creates a line break."
>
  Formatting tokens
</button>
```

<div class="demo-actions"><button class="demo-button" data-lume-title="{b}Formatting token preview{/b}" data-lume="{b}Bold{/b} uses {b}...{/b} and creates strong text.{br}{i}Italic{/i} uses {i}...{/i} and creates emphasis.{br}{c}Code{/c} uses {c}...{/c}; {s}small{/s} uses {s}...{/s}; {l}large{/l} uses {l}...{/l}.{br}{u}Underline{/u} uses {u}...{/u}; {mark}highlight{/mark} uses {mark}...{/mark}; {kbd}Ctrl+K{/kbd} uses {kbd}...{/kbd}.{br}{ol}{li}{b}First item{/b} uses {ol} and {li}.{/li}{li}{i}Second item{/i} remains inside the numbered list.{/li}{/ol}{br}{br}The {br} token creates a line break.">Formatting tokens</button></div>

Supported tokens are:

| Token              | Element             | Use                                                     |
| ------------------ | ------------------- | ------------------------------------------------------- |
| `{b}...{/b}`       | `strong`            | Bold emphasis.                                          |
| `{i}...{/i}`       | `em`                | Italic emphasis.                                        |
| `{c}...{/c}`       | `code`              | Inline code.                                            |
| `{s}...{/s}`       | `small`             | Secondary small text.                                   |
| `{l}...{/l}`       | `span.lume-large`   | Larger text.                                            |
| `{u}...{/u}`       | `u`                 | Underlined text.                                        |
| `{mark}...{/mark}` | `mark`              | Highlighted text.                                       |
| `{kbd}...{/kbd}`   | `kbd`               | Keyboard input.                                         |
| `{emp}...{/lme}`   | `div.lume-emphasis` | Important note or feature callout with a square marker. |
| `{ol}...{/ol}`     | `ol`                | Numbered list container.                                |
| `{ul}...{/ul}`     | `ul`                | Compact unordered list container.                       |
| `{li}...{/li}`     | `li`                | List item inside `{ol}`.                                |
| `{br}`             | `br`                | Line break.                                             |

Semantic LIRL groups use the same shared terminator: `{eyebrow}...{/lme}`, `{p}...{/lme}`, `{row}{label}...{/lme}{value}...{/lme}{/lme}`, `{chip}...{/lme}`, and `{foot}...{/lme}`.

### Composite tokens

Combine compatible inline styles with colon-separated names and close the group with `{/lme}`. Lume nests the generated DOM elements in the order listed while retaining safe text-node rendering.

The Playground toolbar uses LIRL (Lume Intermediate Representation Language): each selected style opens with its token and closes with the shared `{/lme}` terminator, for example `{b}bold{/lme}`. Existing matching closers such as `{/b}` remain supported for backwards compatibility.

```html {title="composite-formatting.html"}
<button
  data-lume="{sp-blue:b:u:i}Pastel emphasis{/lme}{br}{c}npm test{/c} then press {kbd}Enter{/kbd}"
>
  Composite formatting
</button>
```

Supported composite styles are `b`, `i`, `c`, `s`, `l`, `u`, `mark`, `kbd`, and the eight pastel colors `sp-blue`, `sp-mint`, `sp-peach`, `sp-lavender`, `sp-coral`, `sp-lemon`, `sp-sky`, and `sp-rose`. `ol`, `li`, and `br` remain standalone tokens. Unknown styles, malformed groups, and unmatched terminators remain literal text.

Unsupported or unmatched tokens remain text. Lume does not provide a runtime registration API for arbitrary new brace names. If an application needs a custom token, transform its application-owned value before assigning it, or add a separate class to the generated tooltip.

## Editor syntax support

The repository includes editor definitions in `editors/`: a VS Code TextMate grammar, Neovim syntax rules, and a Zed Tree-sitter grammar/injection scaffold. These highlight LIRL inside `data-lume`, `data-lume-title`, and `data-lume-content` attributes without changing normal HTML or JavaScript highlighting.

## HTML content

HTML content is available for application-owned markup through `allowHTML: true`. Set the markup on `data-lume-content`; `data-lume` remains the safe text-and-token path. Lume does not sanitize trusted HTML, so this mode must not receive user input, remote content, or unsanitized server responses.

```js {title="src/help.js"}
const lume = new Lume({
  selector: '[data-html-help]',
  allowHTML: true,
  action: 'click',
});

const help = document.querySelector('[data-html-help]');
help.dataset.lumeTitle = 'Workspace help';
help.dataset.lumeContent =
  '<strong>Keyboard shortcuts</strong><br><small>Use Ctrl+K to search and Esc to close.</small>';
```

The following examples use controlled, static HTML to show common desktop-application patterns. Each trigger is keyboard-focusable and uses click/tap activation.

<div class="html-format-showcase" data-format-html-showcase>
  <button class="html-demo-card html-demo-profile" type="button" data-format-html data-lume-action="click" data-lume-title="Profile summary" data-lume-class="lume-slate" data-format-html-content="<div class='html-tooltip-profile'><span class='html-tooltip-avatar'>SC</span><div><strong>StaticCanvas</strong><small>Lume project profile</small><span class='html-tooltip-status'><i></i> Available for review</span></div></div>">
    <span class="html-demo-avatar" aria-hidden="true">SC</span><span><strong>StaticCanvas</strong><small>Lume project profile</small></span><span class="html-demo-chevron" aria-hidden="true">↗</span>
  </button>
  <button class="html-demo-card html-demo-help" type="button" data-format-html data-lume-action="click" data-lume-title="Detailed help" data-lume-class="lume-info" data-format-html-content="<div class='html-tooltip-help'><strong>Positioning modes</strong><p>Use a preferred direction and let smart collision detection choose a safe fallback.</p><ul><li><code>top</code> starts above the trigger.</li><li><code>smart: true</code> flips when space is limited.</li></ul><small>Use a dialog when this content needs interaction.</small></div>">
    <span class="html-demo-icon" aria-hidden="true">?</span><span><strong>Need help?</strong><small>Positioning and collision</small></span><span class="html-demo-chevron" aria-hidden="true">↗</span>
  </button>
  <button class="html-demo-card html-demo-status" type="button" data-format-html data-lume-action="click" data-lume-title="Build status" data-lume-class="lume-success" data-format-html-content="<div class='html-tooltip-status-panel'><span class='html-tooltip-status-dot'></span><div><strong>Production build ready</strong><small>All checks passed · 42 seconds ago</small></div><code>v0.25.0</code></div>">
    <span class="html-demo-status-dot" aria-hidden="true"></span><span><strong>Production</strong><small>Build ready</small></span><span class="html-demo-chevron" aria-hidden="true">↗</span>
  </button>
</div>

The profile summary uses structured identity content, the help example uses headings, paragraphs, lists, code, and supporting text, and the status card uses a compact state indicator. None of these tooltip bodies should contain controls or links; use a popover or dialog for interactive workflows.

## Title and description values

`data-lume-title` is the optional heading. It uses the same safe parser as the tooltip body, so a title can contain inline emphasis, code, keyboard labels, or a line break. `data-lume` is the default body value; `data-lume-content` takes precedence when both attributes are present.

```js {title="src/main.js"}
const trigger = document.querySelector('[data-help]');
trigger.dataset.lumeTitle = '{b}Save{/b} shortcut';
trigger.dataset.lume = 'Press {kbd}Ctrl+S{/kbd} to save the current document.';
```

Keep values descriptive and non-interactive. Use a dialog or popover for buttons, links, forms, or other content that requires focus management.

## Trusted HTML mode

Trusted HTML mode is disabled by default. Enable it only when the application owns the markup and has controlled the complete value.

```js {title="src/main.js"}
const lume = new Lume({ allowHTML: true });
const trigger = document.querySelector('[data-html-help]');

trigger.dataset.lumeTitle = 'Release status';
trigger.dataset.lumeContent =
  '<strong>Ready</strong><br><small>Published by the build pipeline.</small>';
lume.show(trigger);
```

`allowHTML` renders `data-lume-content` through `innerHTML`. It does not sanitize markup, remove scripts, or validate URLs. Do not pass user input, unsanitized server responses, or third-party content to this mode. For untrusted values, leave `allowHTML` disabled and use `data-lume` or `data-lume-content`; Lume will create text nodes and parse only the supported tokens.

## Playground workflow

The [Playground]({{< relref "/playground" >}}) exposes title, description, trusted HTML, and formatting-token controls. Enter tokens in either text area, enable Trusted HTML only for application-owned markup, and use Reset configuration to restore the defaults.

## Reference

| Configuration               | Default                   | Behavior                                                        |
| --------------------------- | ------------------------- | --------------------------------------------------------------- |
| `data-lume`                 | `''`                      | Safe tooltip body with brace-token parsing.                     |
| `data-lume-content`         | `''`                      | Safe body override; becomes HTML only with `allowHTML: true`.   |
| `data-lume-title`           | `''`                      | Optional safe heading with brace-token parsing.                 |
| `allowHTML`                 | `false`                   | Renders trusted `data-lume-content` as HTML without sanitizing. |
| Composite syntax            | `{b:i:u}...{/lme}`        | Nests compatible inline styles in declaration order.            |
| Toolbar single-style syntax | `{b}...{/lme}`            | Applies one compatible style using the shared LIRL terminator.  |
| LIRL ordered list           | `{ol}{li}...{/lme}{/lme}` | Creates an ordered list with compact numbered markers.          |
| Legacy ordered list         | `{ol}{li}...{/li}{/ol}`   | Backwards-compatible ordered-list form.                         |
| Pastel color syntax         | `{sp-blue:b}...{/lme}`    | Applies a documented CSS class and pastel color.                |
| Unsupported tokens          | Text                      | Preserved literally.                                            |
