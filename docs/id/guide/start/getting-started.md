---
description: Instal BlankPress dengan Bun, jalankan server pengembangan, build output statis, dan temukan lokasi setiap file.
---

# Memulai

BlankPress adalah proyek yang Anda edit langsung; tidak ada perintah generator yang perlu dijalankan setelah menyalinnya.

## Kebutuhan

- [Bun](https://bun.sh/) — skrip di `package.json` memakainya. Jalankan perintah dengan `bun run` seperti di bawah.

## Instal dan jalankan

```bash
bun install
bun run dev
```

Server pengembangan berjalan secara lokal dengan hot reload. Untuk memilih port atau host:

```bash
bun run dev -- --port 8080 --host 0.0.0.0
```

:::tip

Flag diteruskan ke CLI `rspress`. Anda juga bisa memanggil CLI langsung dengan `bunx rspress dev --port 8080 --host 0.0.0.0`.

:::

## Skrip

| Skrip | Fungsinya |
| --- | --- |
| `bun run dev` | Menjalankan server pengembangan lokal |
| `bun run build` | Build situs statis ke `doc_build/` |
| `bun run preview` | Menyajikan hasil build produksi secara lokal |
| `bun run format` | Format tema dan konfigurasi dengan Oxfmt |
| `bun run lint` | Lint tema dan konfigurasi dengan Rslint |
| `bun run update-deps` | Perbarui dependensi secara interaktif |

Lihat [Perintah](/api/commands) untuk flag dan detailnya.

## Struktur proyek

```text
docs/
  en/                    Halaman Inggris (disajikan di /)
    _nav.json            Tautan header
    index.md             Halaman beranda
    guide/
      _meta.json         Bagian, label, dan urutan sidebar
      working-with-llms.md
    api/                 Halaman referensi API
  id/                    Halaman Indonesia (disajikan di /id/)
  public/                Aset statis: logo.svg, logo-dark.svg, favicon.svg, rspress-icon.png
i18n.json                Teks UI bahasa Indonesia
rspress.config.ts        Konfigurasi situs dan tema
theme/
  index.tsx              Entri tema: impor gaya, ekspor Layout dan Nav
  styles/                index.css, layout.css, home.css, motion.css
```

URL halaman mengikuti jalur file di dalam folder bahasanya: `docs/en/guide/start/introduction.md` menjadi `/guide/start/introduction`, dan `docs/id/guide/start/introduction.md` menjadi `/id/guide/start/introduction`.

## Mulai dari prompt AI

Tempelkan prompt berikut ke agen pemrograman AI pilihan Anda dan isi detail proyeknya. Prompt sengaja ditulis dalam bahasa Inggris agar konsisten di berbagai model.

```text title="Prompt"
You are setting up a new documentation site with BlankPress, a minimal Rspress v2 starter template: https://github.com/riipandi/blankpress

Project details:
- Name: <PROJECT_NAME>
- Tagline: <ONE_LINE_DESCRIPTION>
- Repository: <GITHUB_REPO_URL>
- Site URL: <SITE_URL>
- Languages: English at /, Indonesian at /id/

Steps:
1. Scaffold BlankPress into this directory — docs/, theme/, docs/public/, i18n.json, rspress.config.ts, package.json, bun.lock, tsconfig.json, rslint.config.ts, .editorconfig, .oxfmtrc.json, .ncurc.json, and .gitignore — then run `bun install`. Use Bun for every command.
2. Update `rspress.config.ts`: title, description, locale titles and descriptions, `socialLinks`, and `editLink.docRepoBaseUrl`. Keep `themeConfig.defaultLayout` and the pre-paint layout script intact.
3. Replace the sample pages under `docs/en/` and `docs/id/` with my project's documentation, and update `_nav.json` and `_meta.json` so the header and sidebar match. Keep English at / and Indonesian at /id/.
4. Rebrand `docs/public/logo.svg`, `logo-dark.svg`, and `favicon.svg` for the project, translate the UI strings in `i18n.json`, and keep the orange brand color (#ff5e00) unless I provide new colors.
5. Rewrite `README.md` and `AGENTS.md` to describe this project instead of the template.
6. Run `bun run build` and `bun run lint`, and fix any issues until both pass.
```

## Jadikan milik Anda

1. **Ubah detail situs** di `rspress.config.ts`: `title`, `description`, `logo`, `themeConfig`, dan lainnya. Lihat [Konfigurasi](/api/configuration).
2. **Edit atau tambah halaman** di `docs/en` dan `docs/id`, lalu masukkan ke sidebar lewat `_meta.json`. Lihat [MDX & Komponen React](/guide/use-mdx/components) dan [Navigasi & footer](/guide/theme/navigation).
3. **Sesuaikan tampilan** lewat token, aset, dan komponen tema. Lihat [Merek & gaya](/guide/theme/branding) dan [Ikhtisar tema](/guide/theme/overview).
4. **Perbarui label bahasa Indonesia** di `i18n.json`. Lihat [Dokumentasi dua bahasa](/guide/theme/bilingual).

## Deploy

`bun run build` menulis HTML statis, CSS, JS, dan file Markdown ke `doc_build/`. Unggah folder itu ke hosting statis mana pun.
