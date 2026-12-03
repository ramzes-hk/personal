# Personal site

Built with [Astro](https://docs.astro.build). Static output, Markdown content, no client-side JavaScript by default.

## Commands

| Command           | What it does                                    |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Dev server at http://localhost:4321 (shows drafts) |
| `npm run build`   | Build the site into `dist/` (drafts left out)   |
| `npm run preview` | Serve the built `dist/` locally                 |

## Where things live

| To change…                        | Edit                                   |
| --------------------------------- | -------------------------------------- |
| Name, description, social links   | `src/consts.ts`                        |
| Production URL (RSS, sitemap)     | `site` in `astro.config.mjs`           |
| Home / About page text            | `src/pages/index.astro`, `src/pages/about.astro` |
| Blog posts                        | `src/content/blog/*.md` or `*.mdx`     |
| Portfolio projects                | `src/content/projects/*.md` or `*.mdx` |
| Frontmatter fields for both       | `src/content.config.ts`                |
| Colors, fonts, base styles        | `src/styles/global.css`                |
| Default social-share image        | `FallbackImage` in `src/components/BaseHead.astro` |

Add `draft: true` to a post's or project's frontmatter to keep it off the live site.

## Deploy

Push to GitHub, then connect the repo to Cloudflare Pages, Netlify, or Vercel. Use build command `npm run build` and output directory `dist`.
