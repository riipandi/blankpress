---
description: Siapkan halaman Inggris dan Indonesia di BlankPress, rute locale, terjemahan teks UI, dan tambahkan bahasa lain.
---

# Dokumentasi dua bahasa

BlankPress hadir dengan bahasa Inggris sebagai bawaan di `/` dan bahasa Indonesia di `/id/`. Pohon konten maupun antarmuka bisa diterjemahkan, dan pengalih bahasa di header mempertahankan pembaca di halaman yang sama saat berpindah bahasa.

## Locale di konfigurasi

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

- `lang` adalah bahasa bawaan. Ia tidak punya awalan URL.
- `locales` mendaftar setiap bahasa, `label`-nya (ditampilkan di menu bahasa), serta judul dan deskripsi halamannya.
- `route.localeRedirect: 'never'` mencegah `/` mengarahkan ke bahasa browser; `/` selalu berbahasa Inggris dan bahasa Indonesia ada di `/id/`.

## Folder konten

Setiap bahasa memiliki folder di `docs/` dengan struktur jalur yang sama:

```text
docs/en/guide/start/introduction.md   → /guide/start/introduction
docs/id/guide/start/introduction.md   → /id/guide/start/introduction
```

Sebuah halaman ada dalam suatu bahasa bila filenya ada di folder bahasa itu. Pertahankan nama file yang sama di kedua folder agar URL saling bercermin dan pengalih bahasa selalu menemukan pasangannya.

Tulis tautan internal di Markdown tanpa awalan bahasa:

```md
Lihat [Memulai](/guide/start/getting-started).
```

Rspress menyelesaikan tautan sesuai bahasa halaman saat ini: di halaman Inggris mengarah ke `/guide/start/getting-started`, di halaman Indonesia mengarah ke `/id/guide/start/getting-started`.

File navigasi dan sidebar juga per bahasa:

- `docs/en/_nav.json` dan `docs/id/_nav.json` untuk tautan header.
- `_meta.json` di setiap folder konten untuk label dan urutan sidebar.

## Menerjemahkan antarmuka

`i18n.json` menyimpan label yang dipakai Rspress dan tema BlankPress. Setiap key memetakan ke terjemahan:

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

Key bawaan Rspress biasanya cukup ditimpa dengan `id` karena versi Inggris berasal dari Rspress sendiri. Key khusus tema seperti `footerTagline`, `externalLinkText`, `displaySettings`, dan `homeFeatures` mendefinisikan `en` dan `id`; komponen React membacanya dengan `useI18n()`:

```tsx
const t = useI18n();
return <span>{t('footerTagline')}</span>;
```

Saat menambah teks baru yang terlihat di komponen, tambahkan key-nya ke `i18n.json` dengan kedua bahasa sekaligus.

## Helper tema untuk pengalih bahasa

- `theme/LangSwitcher.tsx` membangun menu bahasa dari `site.locales`; bahasa saat ini berupa teks biasa dan bahasa lain menautkan ke halaman yang sama dalam bahasa tersebut.
- `theme/switchRoute.ts` menghitung URL jalur saat ini dalam bahasa atau versi lain, melepas awalan saat ini sebelum menambah awalan target.
- `theme/localePath.ts` menambahkan awalan `/id` untuk bahasa non-bawaan di komponen tema, misalnya pembuat tautan yang dipakai beranda dan footer.
- `theme/Home.tsx` dan `theme/SiteFooter.tsx` memakai `useLocalePath()` untuk tautan internal yang berasal dari frontmatter dan konfigurasi.

## Menambah bahasa lain

1. Tambahkan entri ke `locales` di `rspress.config.ts` dengan `lang`, `label`, `title`, dan `description`.
2. Buat `docs/<lang>/` yang bercermin pada `docs/en/`, lengkap dengan `_nav.json`, halaman, dan label `_meta.json`.
3. Tambahkan terjemahan untuk key tema di `i18n.json`.
4. Jika bahasa baru harus menjadi bawaan, ganti `lang` di `rspress.config.ts` dan `defaultLang` di `theme/localePath.ts`.

Pengalih bahasa dan helper rute otomatis mengenali locale baru.
