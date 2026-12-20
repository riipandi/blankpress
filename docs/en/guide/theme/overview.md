---
description: How the BlankPress theme overrides Rspress, which components and stylesheets it contains, and how to extend them.
---

# Theme overview

Rspress looks for a `theme/` directory next to `docs/`. When it finds one, its `index.tsx` becomes the theme entry: anything it exports replaces or extends the matching component from `@rspress/core/theme-original`, and `export *` keeps the rest of the default theme.

BlankPress uses that entry point to replace four visuals and add a few small pieces around them: the header, the home page, the footer, and the display menu.

## Theme entry

```tsx title="theme/index.tsx"
import './styles/index.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/motion.css';

export * from '@rspress/core/theme-original';
export { Nav } from './Nav';

export function Layout() {
  // ...
}
```

`Layout` wraps the original layout, supplies the custom `Home` through `HomeLayout`, and renders `SiteFooter` in the `bottom` slot. It also sets `data-sidebar` on `<html>` for pages that show the docs sidebar and adds `bp-motion` a couple of frames after mount so the initial page state never animates.

## Components

| File | Role |
| --- | --- |
| `index.tsx` | Theme entry: imports the styles, exports `Layout` and `Nav` |
| `Home.tsx` | Home page: two-column hero with the mascot, feature grid, scroll reveal, Markdown variant for `.md` output |
| `Nav.tsx` | Header: brand, version, primary links, search, language switcher, display settings, GitHub link |
| `MobileMenu.tsx` | Header panel below 769px; closes on navigation, Escape, focus loss, and resize |
| `SiteFooter.tsx` | Slim footer on docs pages; full footer with sidebar sections on home and other pages |
| `DisplaySettings.tsx` | Theme (light/dark/system) and layout (narrow/wide) menu, storage, and layout sync |
| `LangSwitcher.tsx` | Language menu built from `locales`, linking to the same page in each language |
| `VersionSwitcher.tsx` | Version menu shown when the docs have more than one version |
| `Dropdown.tsx` | Click-and-keyboard dropdown shared by the switchers and display settings |
| `external.tsx` | External link check and the out-of-site arrow with screen-reader text |
| `siteNav.ts` | Reads header and footer links from `_nav.json` and `_meta.json`; detects docs pages |
| `localePath.ts`, `switchRoute.ts` | Locale-prefixed paths and same-page language/version switching |
| `GithubLink.tsx` | Labelled GitHub link taken from `themeConfig.socialLinks` |

## Stylesheets

| File | Covers |
| --- | --- |
| `styles/index.css` | Brand tokens, fonts, Rspress color variable overrides, buttons, shared helpers |
| `styles/layout.css` | Container widths, header, sidebar, outline, footer, narrow/wide layouts |
| `styles/home.css` | Home hero and feature grid |
| `styles/motion.css` | Hover, menu, theme, and layout transitions behind `prefers-reduced-motion: no-preference` |

Theme tokens use the `--bp-` prefix, classes use `bp-`, and Rspress variables such as `--rp-c-brand` or `--rp-content-max-width` are overridden where the default palette and sizes need to change.

## Overriding Rspress styles

The theme stylesheets are bundled before the `@rspress/core` styles. A rule with the same specificity as the core one can therefore lose. Two habits avoid that:

- Set Rspress variables on `html:root` instead of `:root`, as `styles/layout.css` does for the column widths.
- Add one level of specificity when overriding a core layout rule, for example `.rp-doc-layout__container > .rp-doc-layout__outline`.

## Next steps

- [Navigation & footer](/guide/theme/navigation) — where the header, sidebar, and footer get their links.
- [Branding & styles](/guide/theme/branding) — colors, fonts, logo, and UI strings.
- [Theme & layout](/guide/theme/display) — the display menu and `defaultLayout`.
