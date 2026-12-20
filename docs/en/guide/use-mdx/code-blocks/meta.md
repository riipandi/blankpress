---
description: Add metadata such as line numbers, wrapping, and titles to BlankPress code blocks.
---

# Meta

Besides the title, we also have some other meta attributes.

```ts lineNumbers wrapCode title="example.ts"
const longLine = 'This code block has line numbers, code wrapping, and a title';
```

Line numbers are already on for every block, so `lineNumbers=false` turns them off for one block:

```ts lineNumbers=false title="no-numbers.ts"
const noLineNumbers = 'This block hides the line-number gutter';
```
