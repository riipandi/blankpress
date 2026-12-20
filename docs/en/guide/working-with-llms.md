---
title: Working with LLMs
description: Point a coding agent at BlankPress documentation with llms.txt, llms-full.txt, and per-page markdown.
---

# Working with LLMs

The docs are written for people, and they are published in a form an LLM can read too: every page is also plain markdown, and two index files list them. A coding agent that reads these writes better BlankPress pages and configuration than one that guesses from memory.

## What the site publishes

| URL | What it is |
| --- | --- |
| `/llms.txt` | An index: every page's title, its markdown link, and a one-sentence description. Small enough to read first |
| `/llms-full.txt` | Every page in one file. Large, so use it when an agent should hold the whole documentation at once |
| `<page>.md` | One page as markdown: add `.md` to a page's URL, as in `/guide/start/introduction.md` |
| `/id/llms.txt` and `/id/llms-full.txt` | The same index and bundle for the Indonesian pages |

Every page also has a **Copy Markdown** button under its title, which copies the same markdown, so you can paste a page into a chat.

## Point an agent at the docs

Give the agent the index and let it fetch the pages it needs:

```text
Read /llms.txt from the BlankPress docs site first, then fetch the pages that
cover what you are about to write before you write it.
```

For a project that uses BlankPress, put the same two lines in the file your agent reads at the start of a session, such as `AGENTS.md`. An agent that cannot fetch URLs can be given `llms-full.txt` as a file instead.

## An example prompt

```text
Add a page about release notes to this BlankPress site.

Read /llms.txt from the docs site first. Create a Markdown page with
frontmatter for title and description, a heading, and code fences for
examples. Keep the existing sidebar order and add the page to _meta.json.
```

## Tips

- **Give the frontmatter.** Every page starts with `title` and `description` frontmatter; the sidebar reads `_meta.json` for order and labels. See [Getting Started](/guide/start/getting-started).
- **Point it at the authoring pages.** [MDX & React components](/guide/use-mdx/components), [Code blocks](/guide/use-mdx/code-blocks/index), and [Container](/guide/use-mdx/container) show every syntax the site renders, including line numbers, code titles, and callouts.
- **Point it at the config.** [Configuration](/api/configuration) documents every key in `rspress.config.ts`, including the BlankPress theme options.
- **Keep code fences labelled.** A language on the fence enables Shiki highlighting and the line-number gutter; meta attributes such as `title="example.ts"` add a file header.
- **Ask for markdown when you want to paste.** The **Copy Markdown** button and the `.md` URL return the same source.

## For contributors

An agent that works on BlankPress itself has its own instructions in the repository: [`AGENTS.md`](https://github.com/riipandi/blankpress/blob/main/AGENTS.md) holds the always-on rules, and the theme lives in [`theme/`](https://github.com/riipandi/blankpress/tree/main/theme). They are written for agents and maintainers alike.
