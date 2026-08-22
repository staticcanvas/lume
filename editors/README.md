# LIRL editor support

LIRL (Lume Intermediate Representation Language) is supported inside Lume's
`data-lume`, `data-lume-title`, and `data-lume-content` attributes.

The editor definitions in this directory highlight the shared `{/lme}`
terminator, inline styles, semantic structures, lists, and `{emp}` callouts.

## VS Code

Open `editors/vscode-lirl` as an extension project and use **Install from VSIX**
after packaging it, or run it as an Extension Development Host. The TextMate
injection targets HTML, JavaScript, TypeScript, JSX, and TSX attributes.

## Neovim

Add `editors/neovim/after` to `runtimepath`, or copy the files into your local
runtime path. The HTML syntax file highlights Lume content attributes without
changing ordinary HTML strings.

## Zed

Zed uses Tree-sitter grammars and injection queries. `editors/zed-lirl` contains
the standalone grammar, HTML injection query, and highlight captures. For local
development, install it as a dev extension after setting the grammar repository
in `extension.toml` to a local `file://` URL. A published Zed extension should
point that entry at the repository and commit containing the generated
Tree-sitter parser.
