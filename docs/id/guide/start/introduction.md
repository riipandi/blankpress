---
description: Apa itu BlankPress — templat awal dokumentasi minimal untuk Rspress v2 dengan tema kustom, dokumentasi dua bahasa, dan output siap LLM.
---

# Pendahuluan

BlankPress adalah templat awal untuk [Rspress](https://rspress.rs/) v2. Rspress membangun situs dengan [Rsbuild](https://rsbuild.rs/) dan React; BlankPress menyediakan bagian yang biasanya harus Anda susun sendiri: tema dokumentasi minimal, konten dua bahasa, konfigurasi navigasi dan sidebar, serta output Markdown untuk LLM.

Ini adalah templat untuk disalin dan diedit, bukan framework tersendiri. Semua yang dilakukan situs ini adalah file biasa di repositori (`rspress.config.ts`, `theme/`, `docs/`), jadi Anda bisa mengubah bagian mana pun tanpa abstraksi yang menghalangi.

## Isi paket

| Bagian | Lokasi | Fungsinya |
| --- | --- | --- |
| Konfigurasi situs | `rspress.config.ts` | Judul, locale, logo, nomor baris kode, dan opsi tema |
| Konten | `docs/en/`, `docs/id/` | Halaman Inggris di `/` dan halaman Indonesia di `/id/` |
| Tema | `theme/` | Navigasi, beranda, footer, pengaturan tampilan, dan gaya kustom |
| Teks UI | `i18n.json` | Label bahasa Indonesia untuk teks bawaan dan teks tema |
| Output LLM | hasil build | `llms.txt`, `llms-full.txt`, dan satu file `.md` per halaman |

## Fitur yang tersedia

- **Rspress v2** — build cepat dari toolchain Rsbuild, routing berbasis file, MDX, dan pencarian teks lengkap bawaan.
- **Tema kustom** — tata letak minimal dengan header lengket, daftar isi lengket, dan footer, bernuansa oranye `#ff5e00`.
- **Pengaturan tampilan** — tema terang, gelap, atau sistem, plus tata letak sempit atau lebar untuk halaman dokumentasi, disimpan di browser.
- **Dokumentasi dua bahasa** — Inggris di `/` dan Indonesia di `/id/`, dengan pengalih bahasa yang tetap di halaman yang sama.
- **Output siap LLM** — `llms.txt`, `llms-full.txt`, dan URL `.md` untuk setiap halaman.
- **Aksesibilitas diperhatikan** — tautan eksternal ditandai dan dibacakan, dropdown bisa dipakai dengan keyboard, dan animasi mengikuti `prefers-reduced-motion`.

## Kebutuhan

- [Bun](https://bun.sh/) untuk skrip di `package.json` (`bun install`, `bun run dev`).

## Langkah berikutnya

- [Memulai](/guide/start/getting-started) — instal, jalankan, dan edit situs.
- [Ikhtisar tema](/guide/theme/overview) — apa yang ditimpa tema dan di mana lokasinya.
- [Konfigurasi](/api/configuration) — referensi `rspress.config.ts`.
- [Bekerja dengan LLM](/guide/working-with-llms) — arahkan coding agent ke dokumentasi ini.
