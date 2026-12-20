---
description: Tambahkan metadata seperti nomor baris, pembungkusan baris, dan judul ke blok kode BlankPress.
---

# Meta

Selain judul, kami juga memiliki beberapa atribut meta lainnya.

```ts lineNumbers wrapCode title="example.ts"
const longLine = 'This code block has line numbers, code wrapping, and a title';
```

Nomor baris sudah aktif untuk setiap blok, jadi `lineNumbers=false` mematikannya untuk satu blok:

```ts lineNumbers=false title="no-numbers.ts"
const noLineNumbers = 'This block hides the line-number gutter';
```
