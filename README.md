# BlankPress

<p align="center">
  <a href="https://github.com/riipandi/blankpress/pulse">
    <img src="https://img.shields.io/badge/contributions-welcome-blue?style=flat-square" alt="Contribution welcome">
  </a>
  <a href="https://github.com/riipandi/blankpress">
    <img src="https://img.shields.io/github/license/riipandi/blankpress?style=flat-square" alt="License">
  </a>
  <a href="https://github.com/riipandi/blankpress">
    <img src="https://img.shields.io/github/languages/top/riipandi/blankpress?style=flat-square" alt="Top language">
  </a>
</p>

<p align="center">
  A multilingual documentation starter template for <a href="https://rspress.rs/">Rspress</a> v2 (Rsbuild + React):<br>
  a minimal custom theme, bilingual English/Indonesian content, and Markdown output for LLMs.
</p>

## Features

- **Minimal custom theme** in orange `#ff5e00` — custom header, home page, footer, and display settings (light/dark/system theme, compact/wide layout).
- **Bilingual docs** — English at `/` and Indonesian at `/id/`, with a language switcher that stays on the current page.
- **LLM-ready output** — `llms.txt`, `llms-full.txt`, and a `.md` URL for every page.
- **Practical tooling** — [Bun](https://bun.sh/) for scripts, [Rslint](https://rslint.rs/) for linting, and [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) for formatting.

> [!NOTE]
> This template is maintained for personal use, so you may encounter rough edges.
> Review the release notes before updating, as breaking changes can occur.

## Stack

| Tool | Role |
| --- | --- |
| [Rspress](https://rspress.rs/) v2 | Static site generator powered by Rsbuild and React |
| [Rsbuild](https://rsbuild.rs/) | High-performance build tool |
| [React](https://react.dev/) | UI library for the custom theme components |
| [TypeScript](https://www.typescriptlang.org/) | Type checking for theme and configuration |
| [Bun](https://bun.sh/) | Runtime, package manager, and script runner |
| [Rslint](https://rslint.rs/) | JavaScript/TypeScript linter |
| [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) | Code formatter |
| [Geom](https://fonts.google.com/specimen/Geom) & [JetBrains Mono](https://www.jetbrains.com/lp/mono/) | Variable fonts via `@fontsource-variable` |

## Quick Start

### Create a new project

```bash
npx degit riipandi/blankpress my-docs
cd my-docs
```

Replace `my-docs` with your project name.

### Install and run

```bash
bun install
bun run dev
```

The dev server starts locally with hot reload. Pass CLI flags after `--`, for example `bun run dev -- --port 8080 --host 0.0.0.0`. The production build is written to `doc_build/`.

For detailed explanation on how things work, check out the [Rspress documentation](https://rspress.rs/guide/start/introduction) and the docs inside this template (start with [`docs/en/guide/start/getting-started.md`](./docs/en/guide/start/getting-started.md)).

## Make It Yours

1. **Change site details** in `rspress.config.ts`: `title`, `description`, `logo`, `themeConfig`, and so on.
2. **Edit or add pages** under `docs/en` and `docs/id`, then place them in the sidebar through `_meta.json`.
3. **Adjust the look** through tokens in `theme/styles/index.css`, assets in `docs/public/`, and theme components in `theme/`.
4. **Update the Indonesian labels** in `i18n.json`.

The in-repo docs cover each of these: [`docs/en/guide/theme/`](./docs/en/guide/theme/) for the theme, [`docs/en/api/`](./docs/en/api/) for the configuration reference, and [`docs/en/guide/working-with-llms.md`](./docs/en/guide/working-with-llms.md) for pointing a coding agent at the docs.

## Scripts

| Script | Description |
| --- | --- |
| `bun run dev` | Start the local dev server with hot reload |
| `bun run build` | Build the static site into `doc_build/` |
| `bun run preview` | Serve the production build locally |
| `bun run format` | Format the codebase with Oxfmt (`format:check` verifies only) |
| `bun run lint` | Lint the theme and configuration with Rslint |
| `bun run update-deps` | Upgrade dependencies interactively via npm-check-updates |

Linting and formatting are configured in [`rslint.config.ts`](./rslint.config.ts) and [`.oxfmtrc.json`](./.oxfmtrc.json). It is recommended to install the [VSCode Oxc plugin](https://marketplace.visualstudio.com/items?itemName=oxc.oxc-vscode) or the equivalent in your editor for format-on-save.

## Deploy

`bun run build` writes static HTML, CSS, JS, and Markdown files to `doc_build/`. Upload that folder to any static host — Netlify, Cloudflare Pages, GitHub Pages, or your own server.

Fork this repository, connect it to [Netlify](https://www.netlify.com/), and pushing to `main` deploys to production. The included [`netlify.toml`](./netlify.toml) runs `bun run build` and publishes `doc_build/`.

<p>
  <a href="https://app.netlify.com/start/deploy?repository=https://github.com/riipandi/blankpress">
    <img src="https://www.netlify.com/img/deploy/button.svg" alt="Deploy to Netlify" height="32" />
  </a>
</p>

## License

[MIT](./LICENSE) © Aris Ripandi
