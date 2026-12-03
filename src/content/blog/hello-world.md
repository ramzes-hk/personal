---
title: 'Hello, world'
description: 'The first post on this site.'
pubDate: '2026-12-03'
---

This is the first post. To write another, add a Markdown file to `src/content/blog/`. The filename becomes the URL, so `my-post.md` is served at `/blog/my-post/`.

Every post starts with frontmatter:

```yaml
---
title: 'Post title'
description: 'One-line summary, used in lists, RSS, and link previews.'
pubDate: '2026-12-03'
# updatedDate: '2026-12-10'
# heroImage: '../../assets/cover.jpg'
# draft: true   # visible in `npm run dev`, hidden on the live site
---
```

Two reference posts, `markdown-style-guide.md` and `using-mdx.mdx`, are marked as drafts. They show up while you run the dev server and are left out of the live site.
