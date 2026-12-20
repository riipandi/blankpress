---
description: Configure BlankPress header links, sidebar sections, footer columns, GitHub link, and edit link.
---

# Navigation & footer

The header and footer do not keep their own list of links. They read the same files that shape the sidebar, so renaming or adding a page in one place updates every navigation surface.

## Header links

Primary links live in `docs/<lang>/_nav.json`. Each entry has a `text`, a `link`, and optionally an `activeMatch` pattern for the current-page highlight.

```json title="docs/en/_nav.json"
[
  {
    "text": "Guide",
    "link": "/guide/start/introduction",
    "activeMatch": "/guide/"
  },
  {
    "text": "API",
    "link": "/api/",
    "activeMatch": "/api/"
  },
  {
    "text": "Homepage",
    "link": "https://ripandis.com"
  }
]
```

Internal links stay locale-less (`/guide/...`); Rspress adds `/id/` when the page is rendered in Indonesian. An external link opens in a new tab with `target="_blank"` and gets the out-of-site arrow and its screen-reader text automatically — the same indicator the theme uses in the footer and on the home page.

English and Indonesian each have their own `_nav.json`, so link labels can be translated.

## Sidebar

Rspress builds the sidebar from `_meta.json` files in each content folder. BlankPress uses the same entries the default theme supports:

- A string lists a page by file name: `"getting-started"`.
- `{ "type": "file", "name": "introduction", "label": "Pendahuluan" }` sets a custom label.
- `{ "type": "dir", "name": "code-blocks", "label": "Code blocks" }` nests another folder.
- `{ "type": "dir-section-header", "name": "start", "label": "Getting Started" }` renders a folder as a titled section.
- `{ "type": "section-header", "label": "AI & Tooling" }` adds a text heading without a link.
- `{ "type": "divider" }` draws a separator between sections.

```json title="docs/en/guide/_meta.json"
[
  {
    "type": "dir-section-header",
    "name": "start",
    "label": "Getting Started"
  },
  { "type": "divider" },
  {
    "type": "dir-section-header",
    "name": "use-mdx",
    "label": "Writing docs"
  },
  { "type": "divider" },
  {
    "type": "dir-section-header",
    "name": "theme",
    "label": "Theme & Customization"
  },
  { "type": "divider" },
  {
    "type": "section-header",
    "label": "AI & Tooling"
  },
  "working-with-llms"
]
```

Each language folder has its own `_meta.json`, which is where the Indonesian labels come from.

To remove a page from the sidebar, leave it out of `_meta.json`. To hide the sidebar for one page, set `sidebar: false` in its frontmatter; `useHasSidebar` in `theme/siteNav.ts` treats such a page as a non-docs page.

## Footer

The footer has two shapes, chosen by `useHasSidebar`:

- **Docs pages** get the slim footer: brand mark, the primary links from `_nav.json`, and the GitHub link.
- **Other pages** (home, 404) get the full footer: brand and tagline, one column per sidebar section, and the links inside that section.

Section titles and links in the footer come from the top-level `guide/_meta.json`. The tagline and other labels come from `i18n.json`, and the copyright line lives in `theme/SiteFooter.tsx`.

The GitHub link is driven by `themeConfig.socialLinks`. Remove the GitHub entry there and both the header icon and the footer link disappear.

```ts title="rspress.config.ts"
themeConfig: {
  socialLinks: [
    {
      icon: 'github',
      mode: 'link',
      content: 'https://github.com/riipandi/blankpress',
    },
  ],
  editLink: {
    docRepoBaseUrl: 'https://github.com/riipandi/blankpress/tree/main/docs',
  },
}
```

`editLink.docRepoBaseUrl` produces the **Edit this page** link at the bottom of each docs page. BlankPress appends the page path — including `en/` or `id/` — to that URL.

## Mobile menu

Below 769px, the header swaps the links and tool buttons for one menu button. Its panel lists the primary links, the languages, the theme choices, and GitHub, and reuses the same `_nav.json` entries and `ExternalIndicator` as the desktop header.
