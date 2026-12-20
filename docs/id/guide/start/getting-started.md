---
description: Pelajari struktur proyek Rspress, pengembangan lokal, build produksi, pratinjau lokal, dan topik dokumentasi berikutnya.
---

# Memulai

## Struktur proyek

Setelah membuat proyek dengan `create-rspress`, Anda akan mendapatkan struktur proyek berikut:

- `docs/` — Direktori sumber dokumentasi, dikonfigurasi melalui `root` di `rspress.config.ts`.
- `docs/_nav.json` — Konfigurasi bilah navigasi.
- `docs/guide/_meta.json` — Konfigurasi sidebar untuk bagian panduan.
- `docs/public/` — Direktori aset statis.
- `theme/` — Direktori tema kustom opsional, dibuat saat Anda memilih templat tema kustom.
- `rspress.config.ts` — File konfigurasi Rspress.

## Pengembangan lokal

Mulai server pengembangan lokal:

```bash
npm run dev
```

:::tip

Anda dapat menentukan nomor port atau host dengan `--port` atau `--host`, misalnya `rspress dev --port 8080 --host 0.0.0.0`.

:::

## Build produksi

Build situs untuk produksi:

```bash
npm run build
```

Secara default, Rspress akan menghasilkan output ke direktori `doc_build`.

## Pratinjau

Pratinjau hasil build produksi secara lokal:

```bash
npm run preview
```

## Langkah berikutnya

- Pelajari cara menggunakan [MDX & Komponen React](/guide/use-mdx/components) di dokumentasi Anda.
- Pelajari penyorotan sintaks dan penyorotan baris pada [Blok kode](/guide/use-mdx/code-blocks/).
- Pelajari [Kontainer kustom](/guide/use-mdx/container) untuk tip, peringatan, dan lainnya.
- Jelajahi [dokumentasi Rspress](https://rspress.rs/) lengkap untuk fitur lanjutan.
