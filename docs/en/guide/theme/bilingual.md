---
description: Set up English and Indonesian pages in BlankPress, route locales, translate UI strings, and add another language.
---

# Bilingual docs

BlankPress ships with English as the default language at `/` and Indonesian under `/id/`. Both the content tree and the interface can be translated, and the header's language switcher keeps readers on the same page when they switch.

## Locales in the config

```ts title="rspress.config.ts"
lang: 'en',
locales: [
  {
    lang: 'en',
    label: 'English',
    title: 'BlankPress',
    description,
  },
  {
    lang: 'id',
    label: 'Bahasa Indonesia',
    title: 'BlankPress',
    description: 'Situs dokumentasi BlankPress multibahasa.',
  },
],
route: { localeRedirect: 'never' },
```

- `lang` is the default language. It has no URL prefix.
- `locales` lists every language, its `label` (shown in the language menu), and its page title and description.
- `route.localeRedirect: 'never'` prevents `/` from redirecting to the browser's language; `/` is always English and Indonesian lives at `/id/`.

## Content folders

Each language has a folder under `docs/` with the same path structure:

```text
docs/en/guide/start/introduction.md   → /guide/start/introduction
docs/id/guide/start/introduction.md   → /id/guide/start/introduction
```

A page exists in a language when the file exists in that folder. Keep the same file names in both folders so URLs mirror each other and the language switcher always finds the counterpart.

Write internal links in Markdown without a language prefix:

```md
See [Getting started](/guide/start/getting-started).
```

Rspress resolves the link in the current language: on an English page it points to `/guide/start/getting-started`, and on an Indonesian page to `/id/guide/start/getting-started`.

Navigation and sidebar files are also per language:

- `docs/en/_nav.json` and `docs/id/_nav.json` for header links.
- `_meta.json` in each content folder for sidebar labels and order.

## Translating the interface

`i18n.json` holds the labels used by Rspress and by the BlankPress theme. Each key maps to translations:

```json
{
  "searchPlaceholderText": { "id": "Cari" },
  "footerTagline": {
    "en": "A multilingual documentation starter template for Rspress.",
    "id": "Templat awal dokumentasi multibahasa untuk Rspress."
  },
  "externalLinkText": {
    "en": "Opens in a new tab",
    "id": "Membuka di tab baru"
  }
}
```

Built-in Rspress keys usually only need the `id` override because English comes from Rspress itself. Theme-only keys such as `footerTagline`, `externalLinkText`, `displaySettings`, and `homeFeatures` define both `en` and `id`; React components read them with `useI18n()`:

```tsx
const t = useI18n();
return <span>{t('footerTagline')}</span>;
```

When you add a new visible string to a component, add its key to `i18n.json` with both languages at the same time.

## Theme helpers for language switching

- `theme/LangSwitcher.tsx` builds the language menu from `site.locales`; the current language is plain text and every other language links to the same page in that language.
- `theme/switchRoute.ts` computes the URL of the current path in another language or version, dropping the current prefixes before adding the target ones.
- `theme/localePath.ts` prefixes a site path with `/id` for non-default languages in theme components, for example the link builder used by the home page and footer.
- `theme/Home.tsx` and `theme/SiteFooter.tsx` use `useLocalePath()` for internal links that come from frontmatter and config.

## Adding another language

1. Add an entry to `locales` in `rspress.config.ts` with its `lang`, `label`, `title`, and `description`.
2. Create `docs/<lang>/` mirroring `docs/en/`, with its own `_nav.json`, pages, and `_meta.json` labels.
3. Add translations for the theme keys in `i18n.json`.
4. If the new language should become the default, change `lang` in `rspress.config.ts` and `defaultLang` in `theme/localePath.ts`.

The switcher and route helpers pick up the new locale automatically.
