Every fixture page shares the same minimal shell (no main landmark, no h1), which axe-core flags as 2 baseline violations (landmark-one-main, page-has-heading-one) regardless of library. Read the "Axe violations" column relative to that shared baseline of 2, not as zero. Each library runs its own default show delay and hide/unmount timing (e.g. Radix defaults to a 700ms open delay); "Peak DOM nodes" and "Hover 30 triggers" reflect one fixed automated hover pass under those defaults, not a delay-normalized comparison.

| Library | Idle DOM nodes | Peak DOM nodes | Hover 30 triggers | Axe violations |
| :--- | :--- | :--- | :--- | :--- |
| Lume | 39 | 44 | 2449 ms | 3 |
| Floating UI | 40 | 40 | 1635 ms | 3 |
| Tippy.js | 42 | 50 | 2307 ms | 3 |
| Hint.css | 39 | 39 | 2022 ms | 2 |
| React Tooltip | 41 | 44 | 2159 ms | 3 |
| Radix Tooltip | 39 | 39 | 1588 ms | 2 |
