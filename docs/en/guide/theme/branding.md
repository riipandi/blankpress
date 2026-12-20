---
description: Customize BlankPress brand colors, typography, logo, favicon, and shared UI strings.
---

# Branding & styles

BlankPress keeps its visual identity in a few predictable places: color and font tokens in `theme/styles/index.css`, logo and favicon files in `docs/public/`, and UI labels in `i18n.json`.

## Colors

The palette is built around the orange `#ff5e00` in `theme/styles/index.css`:

```css
:root {
  --bp-orange-300: #fdba74;
  --bp-orange-400: #fb923c;
  --bp-orange-500: #ff5e00;
  --bp-orange-600: #ea580c;
  --bp-orange-700: #c2410c;
  --bp-orange-800: #9a3412;
  --bp-ink: #0b0f14;
  --bp-accent: var(--bp-orange-500);
  --bp-on-accent: #ffffff;
}
```

- `--bp-accent` and `--bp-on-accent` style the primary home button (Quick Start): orange fill with white text.
- The orange scale maps to Rspress variables (`--rp-c-brand`, `--rp-c-brand-dark`, link colors, code accents) for light and dark themes; update those overrides to change the brand color across the whole site.
- `--bp-ink` is the near-black heading color. The home hero, feature cards, and footer use the same tokens.

To try another brand color, replace the orange scale and the `#ff5e00`-based values in the light/dark blocks. The same tokens feed both themes.

## Typography

BlankPress bundles two variable fonts through `@fontsource-variable`:

- **Geom** for body and UI text.
- **JetBrains Mono** for code, with tabular numerals so code line numbers align.

Both are imported at the top of `theme/styles/index.css` and exposed to Rspress through:

```css
--rp-font-family-base: 'Geom Variable', ui-sans-serif, system-ui, sans-serif;
--rp-font-family-mono: 'JetBrains Mono Variable', ui-monospace, Menlo, monospace;
```

Change those two variables to swap fonts; no separate font CSS is needed if the family is installed as a package or added with a `@font-face` rule.

## Logo and favicon

Static assets live in `docs/public/`:

| File | Used by |
| --- | --- |
| `logo.svg` | Header in light mode, footer brand |
| `logo-dark.svg` | Header in dark mode |
| `favicon.svg` | Browser tab icon |
| `rspress-icon.png` | Home page hero mascot |

They are wired in `rspress.config.ts`:

```ts
icon: '/favicon.svg',
logo: {
  light: '/logo.svg',
  dark: '/logo-dark.svg',
  width: 28,
  height: 28,
},
logoText: 'BlankPress',
head: [
  ['meta', { name: 'theme-color', content: '#ff5e00' }],
],
```

The footer `Brand` component in `theme/SiteFooter.tsx` reads `/logo.svg` and `/logo-dark.svg` directly, and the home hero reads the `image.src` from frontmatter in `docs/<lang>/index.md`. Update those references if you rename an asset.

## UI strings

Static labels for the theme and the site live in `i18n.json`. Theme-only keys provide both languages; Rspress built-in keys override Indonesian while English comes from Rspress:

```json
{
  "footerTagline": {
    "en": "A multilingual documentation starter template for Rspress.",
    "id": "Templat awal dokumentasi multibahasa untuk Rspress."
  },
  "displaySettings": {
    "en": "Display settings",
    "id": "Pengaturan tampilan"
  },
  "externalLinkText": {
    "en": "Opens in a new tab",
    "id": "Membuka di tab baru"
  }
}
```

Read a string in a theme component with `useI18n()`:

```tsx
const t = useI18n();
return <button aria-label={t('displaySettings')}>...</button>;
```

Add a new key to `i18n.json` with `en` and `id` values before using it in a component, so both languages render real text. See [Bilingual docs](/guide/theme/bilingual) for the full setup.

## Where to add styles

All theme CSS lives in `theme/styles/`:

- `index.css` — tokens, fonts, shared primitives, and color overrides.
- `layout.css` — page chrome: container widths, header, sidebar, outline, footer, narrow/wide layouts.
- `home.css` — hero, mascot, and feature grid.
- `motion.css` — transitions guarded by `prefers-reduced-motion`.

Prefer changing a token or a variable in `index.css` before writing a new override. When you do need a new rule, keep the `bp-` class prefix and remember that core Rspress styles load after these files; see [Theme overview](/guide/theme/overview#overriding-rspress-styles).
