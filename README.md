# BlankPress

A multilingual documentation starter template for [Rspress](https://rspress.rs/) v2 (Rsbuild + React): a minimal custom theme, bilingual English/Indonesian content, and Markdown output for LLMs.

<p>
  <a href="https://github.com/riipandi/blankpress/pulse">
    <img src="https://img.shields.io/badge/Contributions-welcome-blue.svg?style=flat-square" alt="Contribution welcome">
  </a>
  <a href="https://github.com/riipandi/blankpress">
    <img src="https://img.shields.io/github/license/riipandi/blankpress?style=flat-square" alt="License">
  </a>
</p>

## Introduction

BlankPress is a starter project for documentation sites built with [Rspress v2](https://rspress.rs/), [Rsbuild](https://rsbuild.rs/), and [React](https://react.dev/). Rspress handles file-based routing, MDX, full-text search, and static generation; BlankPress supplies the parts you would otherwise assemble yourself:

- A quiet, minimal theme in orange `#ff5e00` — custom header, home page, footer, and display settings (light/dark/system theme, compact/wide layout).
- Bilingual docs: English at `/` and Indonesian at `/id/`, with a language switcher that stays on the current page.
- LLM-ready output: `llms.txt`, `llms-full.txt`, and a `.md` URL for every page.
- Practical scripts and tooling: [Bun](https://bun.sh/) for scripts, [Rslint](https://rslint.rs/) for linting, and [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) for formatting.

> [!NOTE]
> This project is a template maintained for personal use, so you may encounter rough edges.
> Review the release notes before updating, as breaking changes can occur.

## The Complete Stack

- [x] [Rspress](https://rspress.rs/) — Static site generator powered by Rsbuild and React.
- [x] [Rsbuild](https://rsbuild.rs/) — High-performance build tool.
- [x] [React](https://react.dev/) — A JavaScript library for building user interfaces.
- [x] [Bun](https://bun.sh/) — Fast JavaScript runtime, package manager, and script runner.
- [x] [TypeScript](https://www.typescriptlang.org/) — Strongly typed programming language.
- [x] [Rslint](https://rslint.rs/) — High-performance JavaScript/TypeScript linter.
- [x] [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) — High-performance code formatter.
- [x] [Geom](https://fonts.google.com/specimen/Geom) & [JetBrains Mono](https://www.jetbrains.com/lp/mono/) — Variable fonts via `@fontsource-variable`.

## Quick Start

### Create a new project

```bash
npx degit riipandi/blankpress my-docs
```

> Replace `my-docs` with your real project name and move into it: `cd my-docs`.

### Up and Running

| Bun               | Description              |
|-------------------|--------------------------|
| `bun install`     | install the dependencies |
| `bun run dev`     | serve with hot reload    |
| `bun run build`   | build for production     |
| `bun run preview` | preview the built site   |

The dev server starts locally with hot reload. Pass CLI flags after `--`, for example `bun run dev -- --port 8080 --host 0.0.0.0`. The production build is written to `doc_build/`.

For detailed explanation on how things work, check out the [Rspress documentation](https://rspress.rs/guide/start/introduction) and the docs inside this template (start with `docs/en/guide/start/getting-started.md`).

## Project Structure

```text
docs/
  en/                    English pages (served at /)
    _nav.json            Header links
    index.md             Home page
    guide/
      _meta.json         Sidebar sections, labels, and order
      working-with-llms.md
    api/                 API reference pages
  id/                    Indonesian pages (served at /id/)
  public/                Static assets: logo.svg, logo-dark.svg, favicon.svg, rspress-icon.png
i18n.json                Indonesian UI strings
rspress.config.ts        Site and theme configuration
theme/
  index.tsx              Theme entry: imports styles, exports Layout and Nav
  styles/                index.css, layout.css, home.css, motion.css
```

A page's URL follows its file path inside its language folder: `docs/en/guide/start/introduction.md` is `/guide/start/introduction`, and `docs/id/guide/start/introduction.md` is `/id/guide/start/introduction`.

## Make It Yours

1. **Change site details** in `rspress.config.ts`: `title`, `description`, `logo`, `themeConfig`, and so on.
2. **Edit or add pages** under `docs/en` and `docs/id`, then place them in the sidebar through `_meta.json`.
3. **Adjust the look** through tokens in `theme/styles/index.css`, assets in `docs/public/`, and theme components in `theme/`.
4. **Update the Indonesian labels** in `i18n.json`.

The in-repo docs cover each of these: `docs/en/guide/theme/` for the theme, `docs/en/api/` for the configuration reference, and `docs/en/guide/working-with-llms.md` for pointing a coding agent at the docs.

## Deploy Your Own

Fork this repository, connect it to [Netlify](https://www.netlify.com/), and pushing to `main` will deploy to production. The included [`netlify.toml`](./netlify.toml) runs `bun run build` and publishes `doc_build/`.

<p>
  <a href="https://app.netlify.com/start/deploy?repository=https://github.com/riipandi/blankpress">
    <img src="https://www.netlify.com/img/deploy/button.svg" alt="Deploy to Netlify" height="32" />
  </a>
</p>

`bun run build` writes static HTML, CSS, JS, and Markdown files to `doc_build/`. Upload that folder to any static host — Netlify, Cloudflare Pages, GitHub Pages, or your own server.

## Development

This project uses [Rslint](https://rslint.rs/) for linting and [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) for formatting, configured in [`rslint.config.ts`](./rslint.config.ts) and [`.oxfmtrc.json`](./.oxfmtrc.json). It's recommended to install the [VSCode Oxc plugin](https://marketplace.visualstudio.com/items?itemName=oxc.oxc-vscode) or the equivalent in your editor for format-on-save.

| Script                   | Description                                                    |
|--------------------------|----------------------------------------------------------------|
| `bun run dev`            | Start the local dev server with hot reload                     |
| `bun run build`          | Build the static site into `doc_build/`                        |
| `bun run preview`        | Serve the production build locally                             |
| `bun run format`         | Format the codebase with Oxfmt (`format:check` verifies only)  |
| `bun run lint`           | Lint the theme and configuration with Rslint                   |
| `bun run update-deps`    | Upgrade dependencies interactively via npm-check-updates       |

## License

[MIT](./LICENSE) © Aris Ripandi
