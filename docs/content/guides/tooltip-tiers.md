---
title: Tooltip tiers
description: Use Lume's minimal, simple, and advanced tooltip tiers with semantic LIRL content.
eyebrow: Guide · Tooltip presentation
---

## Minimal

Use `minimal` for one fact or a truncation reveal.

```html {title="index.html"}
<button data-lume="Copy to clipboard" data-lume-tier="minimal">Copy</button>
<button data-lume="quarterly-report-final-v3.pdf" data-lume-tier="minimal">
  quarterly-repo…pdf
</button>
<button data-lume="8+ characters, 1 number" data-lume-tier="minimal">Password</button>
```

## Simple

Use `simple` for a title and one or two supporting lines. This is the default tier.

```html {title="index.html"}
<button
  data-lume-title="Dashboard"
  data-lume="View system overview and recent activity"
  data-lume-tier="simple"
>
  Dashboard
</button>
```

Simple content can use formatting tokens:

```html {title="index.html"}
<button
  data-lume-title="Requests / sec"
  data-lume="{b}4,812{/lme}{br}{c}↑ 6.2%{/lme} vs. yesterday"
  data-lume-tier="simple"
>
  Aug 19
</button>
```

## Advanced

Use `advanced` for structured API, status, profile, or commit summaries. Semantic LIRL keeps the content text-only and safe:

```html {title="index.html"}
<button
  data-lume-title="formatDate(date, pattern)"
  data-lume-tier="advanced"
  data-lume="{eyebrow}function{/lme}{p}Formats a Date using a token pattern; falls back to locale default when omitted.{/lme}{row}{label}date{/lme}{value}Date{/lme}{chip}required{/lme}{/lme}{row}{label}pattern{/lme}{value}string{/lme}{chip}optional{/lme}{/lme}{row}{label}returns{/lme}{value}string{/lme}{/lme}{foot}lib/date.ts:44{/lme}"
>
  formatDate()
</button>
```

Supported semantic tokens are `{eyebrow}`, `{p}`, `{row}`, `{label}`, `{value}`, `{chip}`, and `{foot}`. Each uses the shared `{/lme}` terminator. Structural tokens are intended for short tooltip content; long explanations belong in documentation or a popover.

## Reference mapping

| Reference example  | Lume expression                          | Tier       |
| ------------------ | ---------------------------------------- | ---------- |
| Copy action        | Plain one-line content                   | `minimal`  |
| Field hint         | Plain one-line content                   | `minimal`  |
| Truncation reveal  | Plain one-line content                   | `minimal`  |
| Dashboard shortcut | Title plus supporting line               | `simple`   |
| Status badge       | Title plus supporting line               | `simple`   |
| Chart data point   | Title plus formatted values              | `simple`   |
| API reference      | Eyebrow, paragraph, rows, chips, footer  | `advanced` |
| Profile hover card | Trusted HTML for avatar/stat composition | `advanced` |
| Commit summary     | Eyebrow, rows, chips, footer             | `advanced` |

The profile example remains a trusted HTML use case because avatars and multi-column statistics are application-owned visual content rather than tooltip text semantics.
