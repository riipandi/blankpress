---
title: Bekerja dengan LLM
description: Arahkan coding agent ke dokumentasi BlankPress dengan llms.txt, llms-full.txt, dan markdown per halaman.
---

# Bekerja dengan LLM

Docs ini ditulis untuk manusia, dan diterbitkan juga dalam bentuk yang bisa dibaca LLM: setiap halaman juga tersedia sebagai markdown biasa, dan dua file indeks mendaftarkannya. Coding agent yang membaca ini menulis halaman dan konfigurasi BlankPress lebih baik daripada yang menebak dari ingatan.

## Yang diterbitkan situs

| URL | Isinya |
| --- | --- |
| `/llms.txt` | Indeks: judul setiap halaman, link markdown-nya, dan deskripsi satu kalimat. Cukup kecil untuk dibaca lebih dulu |
| `/llms-full.txt` | Semua halaman dalam satu file. Besar, jadi pakai ketika agent perlu memegang seluruh dokumentasi sekaligus |
| `<page>.md` | Satu halaman sebagai markdown: tambahkan `.md` ke URL halaman, seperti `/guide/start/introduction.md` |
| `/id/llms.txt` dan `/id/llms-full.txt` | Indeks dan bundel yang sama untuk halaman Bahasa Indonesia |

Setiap halaman juga punya tombol **Copy Markdown** di bawah judulnya, yang menyalin markdown yang sama, jadi kamu bisa menempelkan halaman ke chat.

## Arahkan agent ke docs

Berikan indeks ke agent dan biarkan ia mengambil halaman yang dibutuhkan:

```text
Read /llms.txt from the BlankPress docs site first, then fetch the pages that
cover what you are about to write before you write it.
```

Untuk proyek yang memakai BlankPress, taruh dua baris yang sama di file yang dibaca agent-mu di awal sesi, seperti `AGENTS.md`. Agent yang tidak bisa mengambil URL bisa diberi `llms-full.txt` sebagai file.

## Contoh prompt

```text
Add a page about release notes to this BlankPress site.

Read /llms.txt from the docs site first. Create a Markdown page with
frontmatter for title and description, a heading, and code fences for
examples. Keep the existing sidebar order and add the page to _meta.json.
```

## Tips

- **Beri frontmatter.** Setiap halaman diawali frontmatter `title` dan `description`; sidebar membaca `_meta.json` untuk urutan dan label. Lihat [Memulai](/guide/start/getting-started).
- **Tunjuk halaman penulisan.** [MDX & Komponen React](/guide/use-mdx/components), [Blok kode](/guide/use-mdx/code-blocks/index), dan [Kontainer](/guide/use-mdx/container) menunjukkan semua sintaks yang dirender situs, termasuk nomor baris, judul kode, dan callout.
- **Tunjuk konfigurasi.** [Konfigurasi](/api/configuration) mendokumentasikan setiap key di `rspress.config.ts`, termasuk opsi tema BlankPress.
- **Beri label pada code fence.** Bahasa pada fence mengaktifkan penyorotan Shiki dan gutter nomor baris; atribut meta seperti `title="example.ts"` menambahkan header file.
- **Minta markdown jika ingin menempel.** Tombol **Copy Markdown** dan URL `.md` mengembalikan sumber yang sama.

## Untuk kontributor

Agent yang mengerjakan BlankPress sendiri punya instruksi di repositori: [`AGENTS.md`](https://github.com/riipandi/blankpress/blob/main/AGENTS.md) berisi aturan yang selalu berlaku, dan tema ada di [`theme/`](https://github.com/riipandi/blankpress/tree/main/theme). Semuanya ditulis untuk agent maupun maintainer.
