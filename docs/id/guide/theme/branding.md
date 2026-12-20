---
description: Sesuaikan warna merek, tipografi, logo, favicon, dan teks UI bersama pada BlankPress.
---

# Merek & gaya

BlankPress menyimpan identitas visualnya di beberapa tempat yang mudah ditebak: token warna dan font di `theme/styles/index.css`, file logo dan favicon di `docs/public/`, serta label UI di `i18n.json`.

## Warna

Palet dibangun di sekitar oranye `#ff5e00` di `theme/styles/index.css`:

```css
:root {
  --bp-orange-300: #fdba74;
  --bp-orange-400: #fb923c;
  --bp-orange-500: #ff5e00;
  --bp-orange-600: #ea580c;
  --bp-orange-700: #c2410c;
  --bp-orange-800: #9a3412;
  --bp-ink: #0b0f14;
  --bp-accent: var(--bp-orange-500);
  --bp-on-accent: #ffffff;
}
```

- `--bp-accent` dan `--bp-on-accent` mengatur tombol utama beranda (Mulai Cepat): latar oranye dengan teks putih.
- Skala oranye dipetakan ke variabel Rspress (`--rp-c-brand`, `--rp-c-brand-dark`, warna tautan, aksen kode) untuk tema terang dan gelap; ubah timpaan itu untuk mengganti warna merek di seluruh situs.
- `--bp-ink` adalah warna judul hampir hitam. Hero beranda, kartu fitur, dan footer memakai token yang sama.

Untuk mencoba warna merek lain, ganti skala oranye dan nilai berbasis `#ff5e00` di blok terang/gelap. Token yang sama dipakai kedua tema.

## Tipografi

BlankPress menyertakan dua font variabel lewat `@fontsource-variable`:

- **Geom** untuk teks isi dan UI.
- **JetBrains Mono** untuk kode, dengan angka tabular agar nomor baris kode sejajar.

Keduanya diimpor di bagian atas `theme/styles/index.css` dan diteruskan ke Rspress lewat:

```css
--rp-font-family-base: 'Geom Variable', ui-sans-serif, system-ui, sans-serif;
--rp-font-family-mono: 'JetBrains Mono Variable', ui-monospace, Menlo, monospace;
```

Ubah dua variabel itu untuk mengganti font; tidak perlu CSS font terpisah bila paket font sudah terpasang atau ditambahkan lewat aturan `@font-face`.

## Logo dan favicon

Aset statis ada di `docs/public/`:

| File | Dipakai oleh |
| --- | --- |
| `logo.svg` | Header dalam mode terang, merek footer |
| `logo-dark.svg` | Header dalam mode gelap |
| `favicon.svg` | Ikon tab browser |
| `rspress-icon.png` | Maskot hero halaman beranda |

Aset dipasang di `rspress.config.ts`:

```ts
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
```

Komponen `Brand` di footer `theme/SiteFooter.tsx` membaca `/logo.svg` dan `/logo-dark.svg` langsung, sedangkan hero beranda membaca `image.src` dari frontmatter di `docs/<lang>/index.md`. Perbarui referensi itu bila Anda mengganti nama aset.

## Teks UI

Label statis untuk tema dan situs ada di `i18n.json`. Key khusus tema menyediakan kedua bahasa; key bawaan Rspress menimpa bahasa Indonesia, sedangkan bahasa Inggris berasal dari Rspress:

```json
{
  "footerTagline": {
    "en": "A multilingual documentation starter template for Rspress.",
    "id": "Templat awal dokumentasi multibahasa untuk Rspress."
  },
  "displaySettings": {
    "en": "Display settings",
    "id": "Pengaturan tampilan"
  },
  "externalLinkText": {
    "en": "Opens in a new tab",
    "id": "Membuka di tab baru"
  }
}
```

Baca string di komponen tema dengan `useI18n()`:

```tsx
const t = useI18n();
return <button aria-label={t('displaySettings')}>...</button>;
```

Tambahkan key baru ke `i18n.json` berisi nilai `en` dan `id` sebelum memakainya di komponen, agar kedua bahasa menampilkan teks nyata. Lihat [Dokumentasi dua bahasa](/guide/theme/bilingual) untuk persiapan lengkapnya.

## Tempat menambah gaya

Semua CSS tema ada di `theme/styles/`:

- `index.css` — token, font, primitif bersama, dan timpaan warna.
- `layout.css` — kerangka halaman: lebar kontainer, header, sidebar, outline, footer, layout sempit/lebar.
- `home.css` — hero, maskot, dan kisi fitur.
- `motion.css` — transisi yang dijaga `prefers-reduced-motion`.

Utamakan mengubah token atau variabel di `index.css` sebelum menulis timpaan baru. Bila perlu aturan baru, pertahankan awalan kelas `bp-` dan ingat bahwa gaya inti Rspress dimuat setelah file ini; lihat [Ikhtisar tema](/guide/theme/overview#menimpa-gaya-rspress).
