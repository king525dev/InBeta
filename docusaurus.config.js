// @ts-check
// inBeta — Docusaurus configuration
// Edit `url`, `organizationName` and `projectName` before deploying.

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'inBeta',
  tagline: 'Notes on software, systems, and the craft of writing code.',
  favicon: 'img/favicon.ico',

  // ✏ FILL: your real production URL
  url: 'https://king525dev.github.io/InBeta',
  baseUrl: '/',
  organizationName: 'king525dev',
  projectName: 'InBeta',
  trailingSlash: false,
  onBrokenLinks: 'throw',

  // Treat .md files as plain Markdown (not MDX), so things like "<" or "{" in
  // article text never break the build. Use .mdx only if you need React in a post.
  markdown: {
    format: 'detect',
    hooks: { onBrokenMarkdownLinks: 'warn' },
  },

  i18n: { defaultLocale: 'en', locales: ['en'] },

  // Fonts from the original design (JetBrains Mono for UI, Roboto Mono for body)
  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Roboto+Mono:wght@300;400;500;600;700&display=swap',
      type: 'text/css',
    },
  ],

  // Reads front matter from /blog and exposes it to the homepage.
  plugins: ['./plugins/inbeta-blog-index'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false, // this site is blog-only
        blog: {
          path: './blog',
          routeBasePath: 'blog',
          blogTitle: 'inBeta',
          blogDescription: 'Notes, essays and tutorials on software and systems.',
          showReadingTime: true,
          blogSidebarCount: 0,
          authorsMapPath: 'authors.yml',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {
          customCss: './src/css/inbeta.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'inBeta',
        items: [
          { to: '/', label: 'Home', position: 'left' },
          { to: '/blog', label: 'Archive', position: 'left' },
          { href: 'https://github.com/king525dev', label: 'GitHub', position: 'right' },
        ],
      },
      footer: {
        style: 'light',
        copyright: `&copy; ${new Date().getFullYear()} inBeta &mdash; built with ␛ and ⌨`,
      },
    }),
};

module.exports = config;
