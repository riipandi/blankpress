---
description: Cara tema BlankPress menimpa Rspress, komponen dan stylesheet yang ada di dalamnya, serta cara memperluasnya.
---

# Ikhtisar tema

Rspress mencari direktori `theme/` di samping `docs/`. Jika menemukannya, `index.tsx` di dalamnya menjadi entri tema: apa pun yang diekspornya menggantikan atau memperluas komponen yang sesuai dari `@rspress/core/theme-original`, sedangkan `export *` mempertahankan sisa tema bawaan.

BlankPress memakai titik masuk itu untuk mengganti empat tampilan dan menambahkan beberapa bagian kecil di sekitarnya: header, halaman beranda, footer, dan menu tampilan.

## Entri tema

```tsx title="theme/index.tsx"
import './styles/index.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/motion.css';

export * from '@rspress/core/theme-original';
export { Nav } from './Nav';

export function Layout() {
  // ...
}
```

`Layout` membungkus layout asli, menyediakan `Home` kustom lewat `HomeLayout`, dan merender `SiteFooter` di slot `bottom`. Ia juga memasang `data-sidebar` pada `<html>` untuk halaman yang menampilkan sidebar dokumentasi dan menambahkan `bp-motion` beberapa frame setelah mount agar keadaan awal halaman tidak pernah beranimasi.

## Komponen

| File | Perannya |
| --- | --- |
| `index.tsx` | Entri tema: mengimpor gaya, mengekspor `Layout` dan `Nav` |
| `Home.tsx` | Halaman beranda: hero dua kolom dengan maskot, kisi fitur, reveal saat scroll, varian Markdown untuk output `.md` |
| `Nav.tsx` | Header: merek, versi, tautan utama, pencarian, pengalih bahasa, pengaturan tampilan, tautan GitHub |
| `MobileMenu.tsx` | Panel header di bawah 769px; menutup saat navigasi, Escape, fokus keluar, dan perubahan ukuran |
| `SiteFooter.tsx` | Footer ringkas di halaman dokumentasi; footer lengkap dengan bagian sidebar di beranda dan halaman lain |
| `DisplaySettings.tsx` | Menu tema (terang/gelap/sistem) dan tata letak (sempit/lebar), penyimpanan, dan sinkronisasi layout |
| `LangSwitcher.tsx` | Menu bahasa dari `locales`, menautkan ke halaman yang sama di setiap bahasa |
| `VersionSwitcher.tsx` | Menu versi yang tampil bila dokumentasi punya lebih dari satu versi |
| `Dropdown.tsx` | Dropdown klik dan keyboard yang dipakai pengalih dan pengaturan tampilan |
| `external.tsx` | Pemeriksa tautan eksternal dan panah keluar situs dengan teks pembaca layar |
| `siteNav.ts` | Membaca tautan header dan footer dari `_nav.json` dan `_meta.json`; mendeteksi halaman dokumentasi |
| `localePath.ts`, `switchRoute.ts` | Jalur berawalan locale dan perpindahan bahasa/versi di halaman yang sama |
| `GithubLink.tsx` | Tautan GitHub berlabel dari `themeConfig.socialLinks` |

## Stylesheet

| File | Cakupannya |
| --- | --- |
| `styles/index.css` | Token merek, font, timpaan variabel warna Rspress, tombol, helper bersama |
| `styles/layout.css` | Lebar kontainer, header, sidebar, outline, footer, tata letak sempit/lebar |
| `styles/home.css` | Hero beranda dan kisi fitur |
| `styles/motion.css` | Transisi hover, menu, tema, dan layout di bawah `prefers-reduced-motion: no-preference` |

Token tema memakai awalan `--bp-`, kelas memakai `bp-`, dan variabel Rspress seperti `--rp-c-brand` atau `--rp-content-max-width` ditimpa bila palet dan ukuran bawaan perlu diubah.

## Menimpa gaya Rspress

Stylesheet tema digabung sebelum stylesheet `@rspress/core`. Aturan dengan spesifisitas yang sama dengan aturan inti bisa jadi kalah. Dua kebiasaan menghindarinya:

- Pasang variabel Rspress di `html:root`, bukan `:root`, seperti yang dilakukan `styles/layout.css` untuk lebar kolom.
- Tambahkan satu tingkat spesifisitas saat menimpa aturan layout inti, misalnya `.rp-doc-layout__container > .rp-doc-layout__outline`.

## Langkah berikutnya

- [Navigasi & footer](/guide/theme/navigation) — dari mana header, sidebar, dan footer mengambil tautannya.
- [Merek & gaya](/guide/theme/branding) — warna, font, logo, dan teks UI.
- [Tema & tata letak](/guide/theme/display) — menu tampilan dan `defaultLayout`.
