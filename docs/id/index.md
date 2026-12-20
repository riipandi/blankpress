---
description: BlankPress adalah templat awal untuk situs dokumentasi Rspress, dengan tema kustom, dokumentasi dua bahasa, pencarian, dan Markdown siap LLM.
pageType: home

hero:
  name: BlankPress
  text: Templat awal untuk dokumentasi Rspress
  tagline: 'Starter dokumentasi minimal di atas Rspress v2 (Rsbuild + React): dokumentasi dua bahasa, tema kustom, dan output Markdown untuk LLM.'
  actions:
    - theme: brand
      text: Mulai Cepat
      link: /guide/start/introduction
    - theme: alt
      text: GitHub
      link: https://github.com/riipandi/blankpress
  image:
    src: /rspress-icon.png
    alt: Maskot BlankPress
features:
  - title: Dibangun untuk Rspress v2
    details: Build cepat dari toolchain Rsbuild, MDX, dan pencarian teks lengkap bawaan — dibungkus templat yang Anda miliki sendiri.
    icon: ⚡️
    link: /guide/start/introduction
  - title: Tema kustom
    details: Header, beranda, footer, dan pengaturan tampilan adalah komponen React biasa di theme/ dengan token CSS di satu folder.
    icon: 🎨
    link: /guide/theme/overview
  - title: Dokumentasi dua bahasa
    details: Inggris di / dan Indonesia di /id/, dengan pengalih bahasa, navigasi terjemahan, dan teks UI di i18n.json.
    icon: 🌐
    link: /guide/theme/bilingual
  - title: Pengaturan tampilan
    details: Tema terang, gelap, atau sistem serta tata letak sempit atau lebar untuk halaman dokumentasi, diingat di browser.
    icon: 🖥️
    link: /guide/theme/display
  - title: Siap LLM
    details: llms.txt, llms-full.txt, dan salinan Markdown setiap halaman agar coding agent bisa membaca dan menulis dokumentasi Anda.
    icon: 🤖
    link: /guide/working-with-llms
  - title: Satu file konfigurasi
    details: Metadata situs, locale, logo, nomor baris kode, dan opsi tema ada di rspress.config.ts.
    icon: ⚙️
    link: /api/configuration
---
