# inBeta — Blog

A Docusaurus blog built from the inBeta design. Posts are plain Markdown files in `blog/`. The homepage lists them with search, category and tag filters and Load More. Each article shows its category badge, author, tags, reading time and a table of contents.

---

## 1. Requirements

- **Node.js 20 or newer** (tested on Node 22). Check with `node -v`.
- npm (comes with Node).

## 2. First-time setup

```bash
cd inbeta-site
npm install
```

## 3. Run it locally

```bash
npm start
```

Open http://localhost:3000. The site reloads automatically when you edit a file.

## 4. Build for production

```bash
npm run build
```

This creates a static site in `build/`. Test it locally with `npm run serve` (http://localhost:3000).

---

## 5. Write a new article

1. Copy `templates/new-post.md` into `blog/`.
2. Rename it with the date and a title slug:
   `blog/2026-01-15-my-new-article.md`
3. Edit the front matter at the top and write the body below it:

```markdown
---
title: "My new article"
slug: my-new-article
date: 2026-01-15
authors: [king525dev]
category: tutorial
tags: [css, layout]
description: "One or two sentences shown on the homepage card."
---

Intro paragraph here.

## First section

Body text. **Bold**, *italic*, `inline code`, [links](https://example.com).

```css
.box { display: grid; }
```
```

4. Save. The article appears on the homepage and at `/blog/my-new-article`.

### Front matter reference

| Field         | Required | Example                                  | What it does |
|---------------|----------|------------------------------------------|--------------|
| `title`       | yes      | `"Why Every Developer Should Learn AWK"` | Card title and article heading. Quote it if it contains a colon. |
| `date`        | yes      | `2025-03-02`                             | Sort order and displayed date. Format is `YYYY-MM-DD`. |
| `category`    | yes      | `notes`, `essay` or `tutorial`           | Badge colour and category filter. Must be one of these three (see §8 to add more). |
| `authors`     | no       | `[king525dev]`                           | Keys defined in `blog/authors.yml`. |
| `tags`        | no       | `[awk, shell, unix]`                     | Sidebar tag cloud and tags at the end of the article. Use lowercase. |
| `description` | no       | `"A short summary."`                     | Card excerpt. If omitted, the first ~180 characters are used. |
| `slug`        | no       | `learn-awk`                              | URL: `/blog/learn-awk`. If omitted, the filename (without the date) is used. |

### Writing tips

- Use `##` for section headings. They appear in the table of contents on the right of the article.
- Use fenced code blocks (three backticks, optionally followed by a language name) for code.
- Images: put files in `static/img/` and reference them as `![alt text](/img/your-image.png)`.
- Use `.md` files (not `.mdx`) unless you need React components inside a post. The site is set to read `.md` as plain Markdown, so characters like `<` and `{` in your text won't break the build.
- A post in the `blog/` folder with a future `date` still shows up. Set the date to the publish date you want.

### Delete or hide an article

- **Delete:** remove the `.md` file from `blog/` and rebuild.
- **Hide temporarily:** move the file out of `blog/` (for example into `drafts/`).

---

## 6. Edit the author

Open `blog/authors.yml`:

```yaml
king525dev:
  name: king525dev
  title: Author of inBeta
  url: https://github.com/king525dev
  image_url: https://github.com/king525dev.png
```

- `name`, `title` and `url` are shown on each article.
- `image_url` is the avatar. Replace it with a path such as `/img/me.png` (a file in `static/img/`) or any image URL.
- To add a second author, add another key (for example `ola:`) and reference it as `authors: [king525dev, ola]`.

---

## 7. Change the site's content, colours and layout

### Site title, URL, navbar, footer

Edit `docusaurus.config.js`:

| What | Where |
|------|-------|
| Site title and tagline | `title`, `tagline` |
| **Production URL** (must be changed before deploying) | `url` |
| Navbar links | `themeConfig.navbar.items` |
| Footer copyright text | `themeConfig.footer.copyright` |
| Default theme (dark or light) | `themeConfig.colorMode.defaultMode` |
| Blog page title and description | `presets > blog > blogTitle`, `blogDescription` |
| Number of "recent posts" in the sidebar | `blogSidebarCount` (currently `0`, hidden) |

### Colours, fonts and component styles

Everything visual is in `src/css/inbeta.css`:

- **Colours:** the `:root`, `[data-theme='dark']` and `[data-theme='light']` blocks at the top define every colour. Change `--green` to rebrand the accent colour.
- **Fonts:** `--main-font` (body) and `--mono` (headings and UI). The Google Fonts link is in `docusaurus.config.js` under `stylesheets`.
- **Cards, badges, sidebar, modal:** each component has its own section in the file, named in the comments.

### Homepage layout and text

Edit `src/pages/index.js`:

- `CATEGORIES`: the buttons in the categories sidebar.
- `PAGE_SIZE` and `LOAD_MORE_N`: how many cards show at first and per "Load More" click (currently 6 and 4).
- `TAG_LIMIT`: how many tags appear in the tag cloud (currently 18).
- The text strings in the JSX (search placeholder, headings, modal text).

### Article page

- The category badge above the title is in `src/theme/BlogPostItem/index.js`.
- The article body typography (headings, code blocks, inline code) is styled under `article .markdown` in `src/css/inbeta.css`.

---

## 8. Add a new category

Categories are defined in two places:

1. **`src/pages/index.js`** — add a button to `CATEGORIES`:
   ```js
   {id: 'guide', label: 'Guide'},
   ```
2. **`src/css/inbeta.css`** — add a badge colour (copy an existing `.badge-*` rule):
   ```css
   .badge-guide { background: #e6f7ef; color: #14532d; border-color: #86efac; }
   ```

Then use `category: guide` in the front matter of posts.

---

## 9. Change how posts are read (advanced)

`plugins/inbeta-blog-index/index.js` reads every post's front matter at build time and feeds the homepage. It also checks each file:

- It **fails the build** if a post has no `title` or a missing or invalid `date`. The error message names the file.
- It computes reading time (200 words per minute) and excerpts.

Change `WORDS_PER_MINUTE` or the excerpt length in that file if you want different values.

---

## 10. Subscribe form

The Subscribe button opens a modal that validates the email and shows a success message. **It does not send anything yet.** To connect it to a provider (Mailchimp, Buttondown, ConvertKit, etc.), edit the `submit` function in `SubscribeModal` in `src/pages/index.js` and send the email to your provider's API or form endpoint.

---

## 11. Deploy

The output of `npm run build` is a folder of static files (`build/`). Any static host works.

**Before deploying**, set `url` in `docusaurus.config.js` to your real domain (e.g. `https://inbeta.dev`). Blog links, RSS and the sitemap depend on it.

- **GitHub Pages:** set `organizationName` and `projectName` in `docusaurus.config.js` to your GitHub account and repo, then run `GIT_USER=<your-github-username> npm run deploy`.
- **Netlify / Vercel:** connect the repo. Build command `npm run build`, publish directory `build`.
- **Any other host:** upload the contents of `build/`.

---

## 12. Troubleshooting

| Problem | Fix |
|---------|-----|
| Build fails with `missing "title"` or `missing or invalid "date"` | Check the front matter of the file named in the error. `date` must be `YYYY-MM-DD`. |
| A new post doesn't appear | Make sure it is inside `blog/` and ends in `.md`. Restart `npm start` if it's still missing. |
| Build fails on a broken link | Check internal links point to existing pages or `/blog/<slug>` paths. |
| Text with `<` or `{` breaks the build | Make sure the file ends in `.md`, not `.mdx`. |
| Avatar or Google Fonts don't load | Expected when offline. They load normally on a connected machine. |
| Old content still shows after an edit | Stop the server and run `npm run clear` then `npm start`. |
| `npm install` errors about Node version | Install Node 20 or newer. |

---

## 13. Project structure

```
inbeta-site/
├── blog/                       ← your articles (.md) and authors.yml
├── templates/new-post.md       ← starter template for new articles
├── plugins/inbeta-blog-index/  ← reads front matter, feeds the homepage
├── src/
│   ├── css/inbeta.css          ← all colours, fonts and component styles
│   ├── pages/index.js          ← homepage (search, filters, feed, subscribe)
│   └── theme/BlogPostItem/     ← category badge on article pages
├── static/                     ← images and favicon (served at /)
├── docusaurus.config.js        ← site title, URL, navbar, footer, blog options
├── package.json
└── README.md                   ← this file
```

Folders you should not edit by hand: `node_modules/`, `build/`, `.docusaurus/` (generated).
