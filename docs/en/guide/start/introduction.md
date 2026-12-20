---
description: What BlankPress is — a minimal documentation starter template for Rspress v2 with a custom theme, bilingual docs, and LLM-ready output.
---

# Introduction

BlankPress is a starter template for [Rspress](https://rspress.rs/) v2. Rspress builds the site with [Rsbuild](https://rsbuild.rs/) and React; BlankPress supplies the parts you would otherwise assemble yourself: a minimal documentation theme, bilingual content, navigation and sidebar setup, and Markdown output for LLMs.

It is a template to copy and edit, not a framework of its own. Everything the site does is a plain file in this repository (`rspress.config.ts`, `theme/`, `docs/`), so you can change any part without fighting an abstraction.

## What's in the box

| Part | Where | What it does |
| --- | --- | --- |
| Site config | `rspress.config.ts` | Title, locales, logo, code line numbers, and theme options |
| Content | `docs/en/`, `docs/id/` | English pages at `/` and Indonesian pages at `/id/` |
| Theme | `theme/` | Custom nav, home page, footer, display settings, and styles |
| UI strings | `i18n.json` | Indonesian labels for built-in and theme text |
| LLM output | build output | `llms.txt`, `llms-full.txt`, and one `.md` file per page |

## Included features

- **Rspress v2** — fast builds from the Rsbuild toolchain, file-based routing, MDX, and built-in full-text search.
- **A custom theme** — a quiet, minimal layout with a sticky header, sticky table of contents, and a footer, in orange `#ff5e00`.
- **Display settings** — light, dark, or system theme, plus narrow or wide layout for docs pages, remembered in the browser.
- **Bilingual docs** — English at `/` and Indonesian under `/id/`, with a language switcher that stays on the current page.
- **LLM-ready output** — `llms.txt`, `llms-full.txt`, and a `.md` URL for every page.
- **Accessibility in the details** — external links are marked and announced, dropdowns work with a keyboard, and motion follows `prefers-reduced-motion`.

## Requirements

- [Bun](https://bun.sh/) for the scripts in `package.json` (`bun install`, `bun run dev`).

## Next steps

- [Getting started](/guide/start/getting-started) — install, run, and edit the site.
- [Theme overview](/guide/theme/overview) — what the theme overrides and where it lives.
- [Configuration](/api/configuration) — the `rspress.config.ts` reference.
- [Working with LLMs](/guide/working-with-llms) — point a coding agent at these docs.
