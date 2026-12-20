---
description: Configure BlankPress theme choices, the narrow or wide docs layout, defaultLayout, and reduced motion.
---

# Theme & layout

The sliders button in the header opens **Display settings**. It holds the theme choices for every page and, on docs pages, the layout choices.

## Theme

Readers can choose **Light**, **Dark**, or **System** (follow the operating system). The choice is stored in `localStorage` under `rspress-theme-appearance` with the values `light`, `dark`, or `auto`.

Theme changes use a View Transition cross-fade when the browser supports it and the reader allows motion. Turn it off in `rspress.config.ts`:

```ts
themeConfig: {
  enableAppearanceAnimation: false,
}
```

Colors for both modes live in `theme/styles/index.css`. See [Branding & styles](/guide/theme/branding#colors).

## Narrow and wide layout

Docs pages have two layouts:

- **Narrow** (default) caps the reading column at 720px, with fixed sidebar and outline widths.
- **Wide** lets the reading column take the remaining width and narrows the side gutter to a fixed 28px, so header, content, and footer still line up.

Wide only applies when the viewport is at least 1360px wide and the page has the docs sidebar. The home page and 404 page do not change layout. The layout choice is stored in `localStorage` under `blankpress-layout` with the values `compact` (narrow) or `wide`.

## Set the default layout

The default comes from `themeConfig.defaultLayout` in `rspress.config.ts`:

```ts title="rspress.config.ts"
// `compact` is narrow; `wide` lets the reading column fill the row.
const defaultLayout = 'compact' as const;

const themeConfig = {
  defaultLayout,
  // ...
};
```

The small inline script under `builderConfig.html.tags` reads the stored layout and applies `data-layout` to `<html>` before the first paint, so the page never flashes the other layout:

```ts
children: `try{var l=localStorage.getItem('blankpress-layout');document.documentElement.dataset.layout=l==='wide'||l==='compact'?l:'${defaultLayout}'}catch(e){document.documentElement.dataset.layout='${defaultLayout}'}`,
```

Because the script interpolates the same `defaultLayout` variable, changing that one line updates both the first paint and the React state. A reader's stored choice still wins over the default; to reset it, clear `blankpress-layout` from the browser's local storage.

`defaultLayout` is a theme key, not an Rspress option: `theme/DisplaySettings.tsx` reads it from `site.themeConfig`. It is declared in the separate `themeConfig` object so TypeScript does not flag it as an excess property on `defineConfig`.

## How the switch stays smooth

`theme/DisplaySettings.tsx` toggles `html.bp-layout-transition` for the duration of the change. While the class is on, `theme/styles/motion.css` transitions the content max-width, sidebar and outline margins, and header/footer padding together, so the columns slide instead of snapping.

The motion rules live under `@media (prefers-reduced-motion: no-preference)`. For readers who ask for reduced motion:

- the layout and theme switch instantly;
- dropdowns and hover colors do not animate;
- the home mascot stays still;
- `html.bp-motion` is still added, but no transition applies.

## Other responsive behavior

| Breakpoint | Behavior |
| --- | --- |
| 1360px and up | Wide layout available on docs pages |
| 1280px and up | Sticky table of contents beside the reading column |
| 899px and below | Home hero stacks into one column |
| 768px and below | Page padding narrows to 24px; header links and tools move into the mobile menu panel |

See [Theme overview](/guide/theme/overview) for the components involved.
