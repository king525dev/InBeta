/**
 * inbeta-blog-index
 *
 * Reads every post in /blog at build time, parses its front matter and
 * exposes a clean list of posts to the homepage via Docusaurus global data.
 *
 * Front matter fields understood:
 *   title        (required)  string
 *   date         (required)  YYYY-MM-DD
 *   slug         (optional)  URL segment, defaults to the filename without the date
 *   category     (optional)  notes | essay | tutorial   (shown as the badge)
 *   tags         (optional)  list of strings
 *   description  (optional)  excerpt shown on cards; auto-generated if missing
 *   authors      (optional)  keys from blog/authors.yml
 */
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const PLUGIN_NAME = 'inbeta-blog-index';
const WORDS_PER_MINUTE = 200;

function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function plainText(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')   // fenced code
    .replace(/`[^`]*`/g, ' ')          // inline code
    .replace(/[#>*_\-\[\]()!]/g, ' ')  // markdown punctuation
    .replace(/\s+/g, ' ')
    .trim();
}

function excerptFrom(text, max = 180) {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
}

module.exports = function inbetaBlogIndex(context) {
  const blogDir = path.join(context.siteDir, 'blog');

  return {
    name: PLUGIN_NAME,

    async loadContent() {
      if (!fs.existsSync(blogDir)) return { posts: [] };

      const files = fs
        .readdirSync(blogDir)
        .filter((f) => /\.(md|mdx)$/.test(f));

      const posts = files.map((file) => {
        const raw = fs.readFileSync(path.join(blogDir, file), 'utf8');
        const { data, content } = matter(raw);

        const baseName = file
          .replace(/\.(md|mdx)$/, '')
          .replace(/^\d{4}-\d{2}-\d{2}-/, '');
        const slug = String(data.slug || baseName).replace(/^\/+|\/+$/g, '');

        const date = new Date(data.date);
        if (Number.isNaN(date.getTime())) {
          throw new Error(`[${PLUGIN_NAME}] ${file}: missing or invalid "date" in front matter`);
        }
        if (!data.title) {
          throw new Error(`[${PLUGIN_NAME}] ${file}: missing "title" in front matter`);
        }

        const text = plainText(content);
        const words = text ? text.split(' ').length : 0;

        return {
          title: String(data.title),
          slug,
          permalink: `/blog/${slug}`,
          date: date.toISOString(),
          dateStr: formatDate(date),
          category: String(data.category || 'notes').toLowerCase(),
          tags: (data.tags || []).map((t) => String(t).toLowerCase()),
          excerpt: data.description ? String(data.description) : excerptFrom(text),
          readTime: `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`,
          authors: data.authors || [],
        };
      });

      posts.sort((a, b) => new Date(b.date) - new Date(a.date));
      return { posts };
    },

    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
  };
};
