/* ═══════════════════════════════════════════
   inBeta — Article Page JS
   ═══════════════════════════════════════════ */
'use strict';

// ── THEME TOGGLE ──────────────────────────────────────────────────────────────

const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = document.getElementById('theme-icon');
const htmlEl      = document.documentElement;

function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀' : '🌙';
  localStorage.setItem('inbeta-theme', theme);
}

applyTheme(localStorage.getItem('inbeta-theme') || 'dark');

themeToggle.addEventListener('click', () => {
  applyTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// ── LOAD ARTICLE ──────────────────────────────────────────────────────────────

function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function escapeHTML(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

const id = parseInt(getParam('id'), 10);
const article = (typeof ARTICLES !== 'undefined') && ARTICLES.find(a => a.id === id);

if (!article) {
  // Fallback: not found
  document.getElementById('art-title').textContent   = '404 — Article Not Found';
  document.getElementById('art-body').innerHTML      = '<p>This article could not be found. <a href="index.html" style="color:var(--green)">← Go back</a></p>';
  document.getElementById('art-tags').innerHTML      = '';
  document.getElementById('art-badge').textContent   = '—';
  document.getElementById('art-date').textContent    = '—';
  document.getElementById('breadcrumb-cat').textContent = 'not found';
  document.title = 'inBeta — Not Found';
} else {
  // Populate page title
  document.title = `inBeta — ${article.title}`;

  // Breadcrumb category
  document.getElementById('breadcrumb-cat').textContent = article.category;

  // Header
  document.getElementById('art-title').textContent  = article.title;
  document.getElementById('art-date').textContent   = `${article.dateStr}  ·  ${article.readTime}`;

  const badge = document.getElementById('art-badge');
  badge.textContent = article.category;
  badge.className   = `badge badge-${article.category}`;

  // Body — content is trusted HTML written above
  document.getElementById('art-body').innerHTML = article.content;

  // Tags
  const tagsEl = document.getElementById('art-tags');
  tagsEl.innerHTML = article.tags.map(tag =>
    `<a href="index.html?tag=${encodeURIComponent(tag)}" class="art-tag">#${escapeHTML(tag)}</a>`
  ).join('');
}
