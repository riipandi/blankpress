---
description: Install BlankPress with Bun, run the dev server, build static output, and find where each file lives.
---

# Getting started

BlankPress is a project you edit directly; there is no generator command to run after you copy it.

## Start from an AI prompt

Paste this prompt into an AI coding agent and fill in the project details. It is written in English so it works consistently across models.

```text title="Prompt"
You are setting up a new documentation site with BlankPress, a minimal Rspress v2 starter template: https://github.com/riipandi/blankpress

Project details:
- Name: <PROJECT_NAME>
- Tagline: <ONE_LINE_DESCRIPTION>
- Repository: <GITHUB_REPO_URL>
- Site URL: <SITE_URL>
- Languages: English at /, Indonesian at /id/

Steps:
1. Scaffold BlankPress into this directory — docs/, theme/, docs/public/, i18n.json, rspress.config.ts, package.json, bun.lock, tsconfig.json, rslint.config.ts, .editorconfig, .oxfmtrc.json, .ncurc.json, and .gitignore — then run `bun install`. Use Bun for every command.
2. Update `rspress.config.ts`: title, description, locale titles and descriptions, `socialLinks`, and `editLink.docRepoBaseUrl`. Keep `themeConfig.defaultLayout` and the pre-paint layout script intact.
3. Replace the sample pages under `docs/en/` and `docs/id/` with my project's documentation, and update `_nav.json` and `_meta.json` so the header and sidebar match. Keep English at / and Indonesian at /id/.
4. Rebrand `docs/public/logo.svg`, `logo-dark.svg`, and `favicon.svg` for the project, translate the UI strings in `i18n.json`, and keep the orange brand color (#ff5e00) unless I provide new colors.
5. Rewrite `README.md` and `AGENTS.md` to describe this project instead of the template.
6. Run `bun run build` and `bun run lint`, and fix any issues until both pass.
```

## Requirements

- [Bun](https://bun.sh/) — the scripts in `package.json` use it. Run commands with `bun run` as shown below.

## Install and run

```bash
bun install
bun run dev
```

The dev server starts locally with hot reload. To pick a port or bind a host:

```bash
bun run dev -- --port 8080 --host 0.0.0.0
```

:::tip

The flags go to the `rspress` CLI. You can also call the CLI directly with `bunx rspress dev --port 8080 --host 0.0.0.0`.

:::

## Scripts

| Script | What it does |
| --- | --- |
| `bun run dev` | Start the local dev server |
| `bun run build` | Build the static site into `doc_build/` |
| `bun run preview` | Serve the production build locally |
| `bun run format` | Format the theme and config with Oxfmt |
| `bun run lint` | Lint the theme and configuration with Rslint |
| `bun run update-deps` | Upgrade dependencies interactively |

See [Commands](/api/commands) for flags and details.

## Project structure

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

## Make it yours

1. **Change site details** in `rspress.config.ts`: `title`, `description`, `logo`, `themeConfig`, and so on. See [Configuration](/api/configuration).
2. **Edit or add pages** under `docs/en` and `docs/id`, then place them in the sidebar through `_meta.json`. See [MDX & React components](/guide/use-mdx/components) and [Navigation & footer](/guide/theme/navigation).
3. **Adjust the look** through tokens, assets, and theme components. See [Branding & styles](/guide/theme/branding) and [Theme overview](/guide/theme/overview).
4. **Update the Indonesian labels** in `i18n.json`. See [Bilingual docs](/guide/theme/bilingual).

## Deploy

`bun run build` writes static HTML, CSS, JS, and Markdown files to `doc_build/`. Upload that folder to any static host.
