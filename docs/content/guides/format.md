---
title: Content formatting
description: Format tooltip titles and descriptions with safe brace tokens or explicitly trusted HTML.
eyebrow: Guide · Formatting
---

Lume formats tooltip titles and descriptions with a fixed brace-token vocabulary, while raw HTML remains text unless trusted HTML mode is explicitly enabled.

## Brace tokens

Use the same token syntax in `data-lume`, `data-lume-content`, and `data-lume-title`. Lume creates DOM nodes for supported tokens without evaluating the value as HTML.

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

| Token | Element | Use |
| --- | --- | --- |
| `{b}...{/b}` | `strong` | Bold emphasis. |
| `{i}...{/i}` | `em` | Italic emphasis. |
| `{c}...{/c}` | `code` | Inline code. |
| `{s}...{/s}` | `small` | Secondary small text. |
| `{l}...{/l}` | `span.lume-large` | Larger text. |
| `{u}...{/u}` | `u` | Underlined text. |
| `{mark}...{/mark}` | `mark` | Highlighted text. |
| `{kbd}...{/kbd}` | `kbd` | Keyboard input. |
| `{ol}...{/ol}` | `ol` | Numbered list container. |
| `{li}...{/li}` | `li` | List item inside `{ol}`. |
| `{br}` | `br` | Line break. |

Unsupported or unmatched tokens remain text. Lume does not provide a runtime registration API for arbitrary new brace names. If an application needs a custom token, transform its application-owned value before assigning it, or add a separate class to the generated tooltip.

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
trigger.dataset.lumeContent = '<strong>Ready</strong><br><small>Published by the build pipeline.</small>';
lume.show(trigger);
```

`allowHTML` renders `data-lume-content` through `innerHTML`. It does not sanitize markup, remove scripts, or validate URLs. Do not pass user input, unsanitized server responses, or third-party content to this mode. For untrusted values, leave `allowHTML` disabled and use `data-lume` or `data-lume-content`; Lume will create text nodes and parse only the supported tokens.

## Playground workflow

The [Playground]({{< relref "/playground" >}}) exposes title, description, trusted HTML, and formatting-token controls. Enter tokens in either text area, enable Trusted HTML only for application-owned markup, and use Reset configuration to restore the defaults.

## Reference

| Configuration | Default | Behavior |
| --- | --- | --- |
| `data-lume` | `''` | Safe tooltip body with brace-token parsing. |
| `data-lume-content` | `''` | Safe body override; becomes HTML only with `allowHTML: true`. |
| `data-lume-title` | `''` | Optional safe heading with brace-token parsing. |
| `allowHTML` | `false` | Renders trusted `data-lume-content` as HTML without sanitizing. |
| Unsupported tokens | Text | Preserved literally. |
