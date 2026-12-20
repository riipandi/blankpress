---
description: BlankPress is a starter template for Rspress documentation sites, with a custom theme, bilingual docs, search, and LLM-ready Markdown.
pageType: home

hero:
  name: BlankPress
  text: A starter template for Rspress
  tagline: 'A minimal documentation starter built on Rspress v2 (Rsbuild + React): bilingual docs, a custom theme, and Markdown output for LLMs.'
  actions:
    - theme: brand
      text: Quick Start
      link: /guide/start/introduction
    - theme: alt
      text: GitHub
      link: https://github.com/riipandi/blankpress
  image:
    src: /rspress-icon.png
    alt: BlankPress mascot
features:
  - title: Built for Rspress v2
    details: Fast builds from the Rsbuild toolchain, MDX, and built-in full-text search — wrapped in a template you own.
    icon: ⚡️
    link: /guide/start/introduction
  - title: A custom theme
    details: Header, home page, footer, and display settings are plain React components in theme/ with CSS tokens in one folder.
    icon: 🎨
    link: /guide/theme/overview
  - title: Bilingual docs
    details: English at / and Indonesian at /id/, with a language switcher, translated navigation, and UI strings in i18n.json.
    icon: 🌐
    link: /guide/theme/bilingual
  - title: Display settings
    details: Light, dark, or system theme and narrow or wide layout for docs pages, remembered in the browser.
    icon: 🖥️
    link: /guide/theme/display
  - title: LLM-ready
    details: llms.txt, llms-full.txt, and a Markdown copy of every page so coding agents can read and write your docs.
    icon: 🤖
    link: /guide/working-with-llms
  - title: One config file
    details: Site metadata, locales, logo, code line numbers, and theme options live in rspress.config.ts.
    icon: ⚙️
    link: /api/configuration
---
