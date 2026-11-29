# Henry Theme

A personal Obsidian theme based on [GitHub Theme](https://github.com/krios2146/obsidian-theme-github) 1.1.7, with quieter neutral typography, consistent Reading / Live Preview rendering, integrated vault CSS, and no Style Settings dependency.

## Features

- Live Preview typography is the baseline. Reading view follows Obsidian's text-size setting and matches paragraph, heading, list, quote, code and table rhythm.
- Dark and light headings use the text palette; links use underlines rather than saturated colors. Cite and callouts retain semantic color. Code keeps its syntax palette.
- Integrates the previous `github.css` table, image alignment/hold-to-enlarge, Mermaid fit-and-hold-to-zoom, and heading inline-code fixes.
- Styles native Obsidian Bases tables with a centered layout, rounded headers, subtle horizontal separators, hover feedback and muted metadata; no GoodBases dependency.
- Keeps GitHub-style callouts, inline code, Obsidian controls, kanban styles and colorblind palettes.

CSS can only replace styling. Shiki Highlighter, Mousewheel Image Zoom, CJK Emphasis Fix and Mermaid View still provide behavior and are not replaced by the theme. Style Settings and GoodBases are not required.

## Local development

```sh
npm install
npm run check
OBSIDIAN_VAULT="/path/to/vault" npm run install:local
```

The source CSS is in `src/`. `theme.css` is generated. Keep `LICENSE` and `UPSTREAM-NOTICES.md` with redistributed copies.

Upstream source snapshot: commit `0ec83a88de1161ed0311f76b2e962b6a233121da`, stored at `src/upstream.css`.

## Install manually

1. Download `theme.css` and `manifest.json` from this repository.
2. Create a `Henry` folder under your vault's `.obsidian/themes/` directory.
3. Place both files in that folder.
4. In Obsidian, open **Settings → Appearance → Themes** and select **Henry**.

Henry is a personal derivative and is not currently listed in the Obsidian community theme store.

## Attribution

The upstream documentation is preserved in [docs/UPSTREAM-README.md](docs/UPSTREAM-README.md) for reference. Its screenshots and installation instructions describe the original GitHub Theme. See [UPSTREAM-NOTICES.md](UPSTREAM-NOTICES.md) and [LICENSE](LICENSE) for attribution and licensing.
