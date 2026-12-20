# AGENTS.md

BlankPress is a multilingual documentation starter template built on Rspress v2 (Rsbuild + React).
You are helping maintain this template for its author.

## Tooling

- Rspress 2 (`@rspress/core`) builds the site with Rsbuild and React; Bun runs the scripts (`bun install`, `bun run …`).
- Styling: plain CSS in `theme/styles/` (`--bp-` tokens, `bp-` classes) layered over Rspress variables (`--rp-*`) — no CSS framework.
- Lint/format: Rslint (`rslint`) for linting and Oxfmt (`oxfmt`) for formatting — no ESLint/Prettier.
- Fonts: Geom and JetBrains Mono variable fonts via `@fontsource-variable`.

## Commands (bun)

- `bun run dev` — dev server with hot reload.
- `bun run build` — static build into `doc_build/` (HTML, hashed assets, `sitemap.xml`, `llms.txt`, `llms-full.txt`, and one `.md` per page).
- `bun run preview` — serve `doc_build/` locally after a build.
- `bun run lint` — Rslint over the theme and config; `bun run format` — Oxfmt write; `bun run format:check` — verify only.
- `bun run update-deps` — upgrade dependencies interactively via `npm-check-updates` (settings in `.ncurc.json`).

## Architecture

- `docs/` — content root (`root` in `rspress.config.ts`).
  - `docs/en/` — English pages, served at `/` (`lang: 'en'`).
  - `docs/id/` — Indonesian pages, served at `/id/`.
  - `docs/public/` — static assets copied to the build root (`logo.svg`, `logo-dark.svg`, `favicon.svg`, `rspress-icon.png`).
  - `_nav.json` sets header links per language; nested `_meta.json` files set sidebar sections, labels, order.
- `theme/` — custom theme; `index.tsx` imports the stylesheets, exports `Layout` and `Nav`, and re-exports `@rspress/core/theme-original`.
  - `Home.tsx` — home page hero + features from page frontmatter, plus a plain-Markdown variant.
  - `Nav.tsx`, `MobileMenu.tsx`, `SiteFooter.tsx` — header, narrow-screen panel, and footer.
  - `DisplaySettings.tsx` — theme (light/dark/system) and layout (compact/wide) menu, storage, and layout sync.
  - `LangSwitcher.tsx`, `VersionSwitcher.tsx`, `Dropdown.tsx`, `GithubLink.tsx`, `external.tsx` — switchers, menu primitive, GitHub link, external-link indicator.
  - `siteNav.ts`, `localePath.ts`, `switchRoute.ts` — nav/footer data from `_nav.json` and `_meta.json`, locale paths, same-page switching.
  - `styles/` — `index.css` (tokens, base, docs typography), `layout.css` (container, header, sidebar, outline, footer, layouts), `home.css` (hero + features), `motion.css` (transitions behind reduced-motion).
- `i18n.json` — Indonesian labels for built-in Rspress keys and theme-only keys.
- `rspress.config.ts` — site config plus `themeConfig`; the theme-only `defaultLayout` lives in a separate object to avoid the excess-property check, and the inline head script applies the stored/default layout before first paint.
- URLs follow file paths inside a language folder: `docs/en/guide/start/introduction.md` → `/guide/start/introduction`, `docs/id/…` → `/id/…`. Internal links are written locale-less (`/guide/...`); Rspress prepends `/id/` automatically.

## Conventions

- Brand orange `#ff5e00`; tokens in `theme/styles/index.css` (`--bp-orange-*`, `--bp-accent`, `--bp-on-accent`), mapped onto `--rp-c-brand*` for light and dark. `--bp-on-accent` is white for the primary button.
- Theme CSS is bundled before `@rspress/core` CSS: equal-specificity overrides can lose — raise specificity (e.g. `html:root` for variables) or follow the patterns in `theme/styles/layout.css`.
- Keep Rspress technical identifiers as-is (`@rspress/core`, `rspress.config.ts`, `rspress` CLI, `create-rspress`); user-facing copy says "BlankPress".
- External links get the arrow-out-of-box indicator + screen-reader text (`.bp-external-icon`, `.bp-sr`); reuse `ExternalIndicator` / `isExternalLink` from `theme/external.tsx`.
- The outline aside must stay pinned while scrolling: `.rp-doc-layout__container > .rp-doc-layout__outline` sets `align-self: flex-start; height: auto; max-height: calc(100vh - var(--rp-nav-height) - var(--bp-banner-height, 0px))` at `min-width: 1280px`; `.rp-outline__divider` stays.
- Layout is `compact` (narrow) or `wide`, set by `themeConfig.defaultLayout` (default `'compact'`); a reader's pick is stored under `blankpress-layout`, the theme under `rspress-theme-appearance`.
- Motion lives behind `prefers-reduced-motion: no-preference`; keep `html.bp-motion` gating so the first paint never animates.
- Docs are bilingual: every page exists in `docs/en/` and `docs/id/`; Indonesian internal links stay locale-less. Frontmatter `title`/`description` on every page; home hero and features come from `docs/<lang>/index.md` frontmatter (quote the `tagline` — it contains a colon).
- Code blocks show line numbers by default (`markdown.showLineNumbers: true`); `lineNumbers=false` hides them per block.
- Do not add `tgz`/lockfile edits by hand; run `bun install` when dependencies change.

## Gotchas

- `theme/index.tsx` must keep `export * from '@rspress/core/theme-original'`.
- `rspress.config.ts` uses `__dirname` in an ESM file — Rspress evaluates the config with CJS interop; keep the pattern.
- Don't put `defaultLayout` directly in `defineConfig({ themeConfig })` — TypeScript rejects the unknown key; keep it in the separate `themeConfig` object.
- `useI18n()` is typed to built-in keys; theme-only keys work at runtime but need a cast or the repo's pattern if strict typing complains.
- Changing the layout key or storage names must match the inline pre-paint script in `rspress.config.ts`.
- `.oxfmtrc.json` ignores `docs/` and markdown; run `bun run format` after editing `theme/` or root TS files.

## Related Docs

- Inside the repo: `docs/en/guide/theme/overview.md` for the theme map, `docs/en/guide/working-with-llms.md` for LLM output, `docs/en/api/configuration.mdx` for config keys.
- Rslint: https://rslint.rs/llms.txt
- Rspress: https://rspress.rs/llms.txt
