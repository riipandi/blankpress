---
description: Konfigurasikan pilihan tema, tata letak dokumentasi sempit atau lebar, defaultLayout, dan pengurangan gerakan pada BlankPress.
---

# Tema & tata letak

Tombol penggeser di header membuka **Pengaturan tampilan**. Isinya pilihan tema untuk semua halaman dan, di halaman dokumentasi, pilihan tata letak.

## Tema

Pembaca bisa memilih **Terang**, **Gelap**, atau **Sistem** (mengikuti sistem operasi). Pilihan disimpan di `localStorage` dengan key `rspress-theme-appearance` bernilai `light`, `dark`, atau `auto`.

Perubahan tema memakai cross-fade View Transition bila browser mendukungnya dan pembaca mengizinkan animasi. Matikan di `rspress.config.ts`:

```ts
themeConfig: {
  enableAppearanceAnimation: false,
}
```

Warna untuk kedua mode ada di `theme/styles/index.css`. Lihat [Merek & gaya](/guide/theme/branding#warna).

## Tata letak sempit dan lebar

Halaman dokumentasi punya dua tata letak:

- **Sempit** (bawaan) membatasi kolom baca di 720px, dengan lebar sidebar dan outline tetap.
- **Lebar** membiarkan kolom baca mengambil sisa lebar dan mempersempit gutter samping menjadi 28px tetap, sehingga header, konten, dan footer tetap sejajar.

Mode lebar hanya berlaku bila viewport minimal 1360px dan halaman menampilkan sidebar dokumentasi. Halaman beranda dan 404 tidak berubah tata letak. Pilihan tata letak disimpan di `localStorage` dengan key `blankpress-layout` bernilai `compact` (sempit) atau `wide` (lebar).

## Menentukan tata letak bawaan

Nilai bawaan berasal dari `themeConfig.defaultLayout` di `rspress.config.ts`:

```ts title="rspress.config.ts"
// `compact` adalah sempit; `wide` membiarkan kolom baca memenuhi baris.
const defaultLayout = 'compact' as const;

const themeConfig = {
  defaultLayout,
  // ...
};
```

Skrip inline kecil di `builderConfig.html.tags` membaca tata letak tersimpan dan memasang `data-layout` pada `<html>` sebelum paint pertama, sehingga halaman tidak pernah berkedip memakai tata letak lain:

```ts
children: `try{var l=localStorage.getItem('blankpress-layout');document.documentElement.dataset.layout=l==='wide'||l==='compact'?l:'${defaultLayout}'}catch(e){document.documentElement.dataset.layout='${defaultLayout}'}`,
```

Karena skrip menyisipkan variabel `defaultLayout` yang sama, mengubah satu baris itu memperbarui paint pertama sekaligus state React. Pilihan tersimpan pembaca tetap mengalahkan nilai bawaan; untuk mengatur ulang, hapus `blankpress-layout` dari local storage browser.

`defaultLayout` adalah key tema, bukan opsi Rspress: `theme/DisplaySettings.tsx` membacanya dari `site.themeConfig`. Key ini dideklarasikan di objek `themeConfig` terpisah agar TypeScript tidak menandainya sebagai properti berlebih pada `defineConfig`.

## Bagaimana perpindahan tetap mulus

`theme/DisplaySettings.tsx` menyalakan `html.bp-layout-transition` selama perubahan berlangsung. Selama kelas itu aktif, `theme/styles/motion.css` mentransisikan max-width konten, margin sidebar dan outline, serta padding header/footer bersama-sama, jadi kolom bergeser alih-alih meloncat.

Aturan gerakan berada di bawah `@media (prefers-reduced-motion: no-preference)`. Untuk pembaca yang meminta pengurangan gerakan:

- tata letak dan tema berganti seketika;
- dropdown dan warna hover tidak beranimasi;
- maskot beranda diam;
- `html.bp-motion` tetap ditambahkan, tetapi tidak ada transisi yang berlaku.

## Perilaku responsif lainnya

| Breakpoint | Perilaku |
| --- | --- |
| 1360px ke atas | Tata letak lebar tersedia di halaman dokumentasi |
| 1280px ke atas | Daftar isi lengket di samping kolom baca |
| 899px ke bawah | Hero beranda menumpuk satu kolom |
| 768px ke bawah | Padding halaman menyempit ke 24px; tautan dan alat header pindah ke panel menu seluler |

Lihat [Ikhtisar tema](/guide/theme/overview) untuk komponen yang terlibat.
