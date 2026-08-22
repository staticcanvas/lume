---
title: Editor syntax support
description: Highlight LIRL inside Lume data attributes in VS Code, Neovim, and Zed.
eyebrow: Guide · Developer experience
---

LIRL is designed to stay readable in source files as well as in the Playground. The repository includes editor definitions under [`editors/`](https://gitlab.com/staticcanvas/lume/-/tree/develop/editors) for the three editor workflows below.

## VS Code

The VS Code package uses a TextMate grammar and injects LIRL highlighting into `data-lume`, `data-lume-title`, and `data-lume-content` attributes in HTML, JavaScript, JSX, TypeScript, and TSX. It also supports standalone `.lirl` files.

Use the package in `editors/vscode-lirl`, then package it as a VSIX or launch it as an Extension Development Host.

## Neovim

The Neovim definitions live under `editors/neovim/after/syntax`. Add that directory to `runtimepath`, or copy the `after` directory into your Neovim runtime path. The rules highlight Lume attributes while preserving normal HTML, JavaScript, and TypeScript syntax.

## Zed

Zed uses Tree-sitter for language grammars and injection queries. The `editors/zed-lirl` directory includes the LIRL grammar source, highlight captures, and HTML injection query. For local development, install it as a dev extension with a local grammar repository; a published extension should point `extension.toml` at the repository and commit containing the generated Tree-sitter parser.

## Token coverage

All definitions cover inline tokens (`b`, `i`, `c`, `s`, `l`, `u`, `mark`, `kbd`), lists (`ul`, `ol`, `li`), semantic structures (`eyebrow`, `p`, `row`, `label`, `value`, `chip`, `foot`), `{emp}` callouts, pastel combinations, and the shared `{/lme}` terminator.
