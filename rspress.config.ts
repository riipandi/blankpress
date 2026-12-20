import * as path from 'node:path';
import { defineConfig } from '@rspress/core';

const description = 'A multilingual documentation starter template for Rspress.';

// The layout docs pages open in: `compact` (narrow) or `wide` (the reading column fills the row). The theme
// reads it as `themeConfig.defaultLayout`; a layout a reader picks in the header is stored and wins from then
// on. The inline script applies this default before the first paint so the page never flashes the other one.
const defaultLayout = 'compact' as const;

// Kept out of the `defineConfig` call so this theme-only key does not hit ThemeConfig's excess property check.
const themeConfig = {
  defaultLayout,
  enableAppearanceAnimation: true,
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
};

export default defineConfig({
  builderConfig: {
    html: {
      tags: [
        {
          tag: 'script',
          head: true,
          append: false,
          children: `try{var l=localStorage.getItem('blankpress-layout');document.documentElement.dataset.layout=l==='wide'||l==='compact'?l:'${defaultLayout}'}catch(e){document.documentElement.dataset.layout='${defaultLayout}'}`,
        },
      ],
    },
  },
  root: path.join(__dirname, 'docs'),
  title: 'BlankPress',
  description,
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
  markdown: {
    showLineNumbers: true,
  },
  themeConfig,
});
