---
description: Konfigurasikan tautan header, bagian sidebar, kolom footer, tautan GitHub, dan tautan edit BlankPress.
---

# Navigasi & footer

Header dan footer tidak menyimpan daftar tautannya sendiri. Keduanya membaca file yang sama yang membentuk sidebar, jadi mengubah nama atau menambah halaman di satu tempat memperbarui semua bagian navigasi.

## Tautan header

Tautan utama ada di `docs/<lang>/_nav.json`. Setiap entri memiliki `text`, `link`, dan opsional `activeMatch` untuk sorotan halaman aktif.

```json title="docs/id/_nav.json"
[
  {
    "text": "Panduan",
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

Tautan internal ditulis tanpa awalan bahasa (`/guide/...`); Rspress menambahkan `/id/` saat halaman dirender dalam bahasa Indonesia. Tautan eksternal terbuka di tab baru dengan `target="_blank"` dan otomatis mendapat panah keluar situs beserta teks pembaca layar — indikator yang sama dengan yang dipakai tema di footer dan beranda.

Bahasa Inggris dan Indonesia punya `_nav.json` masing-masing, jadi label tautan bisa diterjemahkan.

## Sidebar

Rspress membangun sidebar dari file `_meta.json` di setiap folder konten. BlankPress memakai entri yang sama dengan tema bawaan:

- String menampilkan halaman berdasarkan nama file: `"getting-started"`.
- `{ "type": "file", "name": "introduction", "label": "Pendahuluan" }` memberi label kustom.
- `{ "type": "dir", "name": "code-blocks", "label": "Blok kode" }` menyarangkan folder lain.
- `{ "type": "dir-section-header", "name": "start", "label": "Memulai" }` menampilkan folder sebagai bagian berjudul.
- `{ "type": "section-header", "label": "AI & Perangkat" }` menambah judul teks tanpa tautan.
- `{ "type": "divider" }` menggambar pemisah antarbagian.

```json title="docs/id/guide/_meta.json"
[
  {
    "type": "dir-section-header",
    "name": "start",
    "label": "Memulai"
  },
  { "type": "divider" },
  {
    "type": "dir-section-header",
    "name": "use-mdx",
    "label": "Menulis dokumentasi"
  },
  { "type": "divider" },
  {
    "type": "dir-section-header",
    "name": "theme",
    "label": "Tema & Kustomisasi"
  },
  { "type": "divider" },
  {
    "type": "section-header",
    "label": "AI & Perangkat"
  },
  "working-with-llms"
]
```

Setiap folder bahasa punya `_meta.json` sendiri, di situlah label bahasa Indonesia berasal.

Untuk menyembunyikan halaman dari sidebar, keluarkan dari `_meta.json`. Untuk menyembunyikan sidebar pada satu halaman, pasang `sidebar: false` di frontmatter-nya; `useHasSidebar` di `theme/siteNav.ts` memperlakukannya sebagai halaman non-dokumentasi.

## Footer

Footer punya dua bentuk, dipilih oleh `useHasSidebar`:

- **Halaman dokumentasi** memakai footer ringkas: merek, tautan utama dari `_nav.json`, dan tautan GitHub.
- **Halaman lain** (beranda, 404) memakai footer lengkap: merek dan tagline, satu kolom per bagian sidebar, beserta tautan di dalam bagian itu.

Judul bagian dan tautan footer berasal dari `guide/_meta.json` tingkat atas. Tagline dan label lain berasal dari `i18n.json`, sedangkan baris hak cipta ada di `theme/SiteFooter.tsx`.

Tautan GitHub dikendalikan oleh `themeConfig.socialLinks`. Hapus entri GitHub di sana dan ikon header serta tautan footer ikut hilang.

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

`editLink.docRepoBaseUrl` menghasilkan tautan **Edit halaman ini** di bawah setiap halaman dokumentasi. BlankPress menambahkan jalur halaman — termasuk `en/` atau `id/` — ke URL tersebut.

## Menu seluler

Di bawah 769px, header mengganti tautan dan tombol alat dengan satu tombol menu. Panelnya memuat tautan utama, bahasa, pilihan tema, dan GitHub, serta memakai entri `_nav.json` dan `ExternalIndicator` yang sama dengan header desktop.
