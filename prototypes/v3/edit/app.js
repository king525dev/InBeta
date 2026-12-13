/* ═══════════════════════════════════════════
   inBeta — Blog App JS v3
   ═══════════════════════════════════════════ */
'use strict';

// ── DATA (from data.js) ───────────────────────────────────────────────────────

const articles = ARTICLES.map(a => ({
  ...a,
  date: new Date(a.date)
})).sort((a, b) => b.date - a.date);

// ── STATE ─────────────────────────────────────────────────────────────────────

const PAGE_SIZE   = 6;
const LOAD_MORE_N = 4;

let state = { search: '', category: 'all', tag: '', visible: PAGE_SIZE };

// ── HELPERS ───────────────────────────────────────────────────────────────────

function escapeHTML(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function matchesSearch(a, q) {
  if (!q) return true;
  const l = q.toLowerCase();
  return a.title.toLowerCase().includes(l) ||
         a.excerpt.toLowerCase().includes(l) ||
         a.category.toLowerCase().includes(l) ||
         a.tags.some(t => t.toLowerCase().includes(l));
}

function getFiltered() {
  return articles.filter(a =>
    (state.category === 'all' || a.category === state.category) &&
    (!state.tag || a.tags.includes(state.tag)) &&
    matchesSearch(a, state.search)
  );
}

// ── TOAST ─────────────────────────────────────────────────────────────────────

function toast(msg, type = 'ok') {
  const icons = { ok:'✓', warn:'⚠', error:'✗', info:'◈' };
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'sz-toast';
  el.style.borderLeftColor = type === 'error' ? '#D94F3D' : 'var(--green)';
  el.innerHTML = `<span>${icons[type]||icons.ok}</span><span>${msg}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add('is-exiting');
    setTimeout(() => el.remove(), 250);
  }, 3000);
}

// ── SCROLL REVEAL ─────────────────────────────────────────────────────────────

function revealCards() {
  const cards = document.querySelectorAll('.article-card');
  if (!('IntersectionObserver' in window)) {
    cards.forEach(c => c.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('is-visible'), i * 60);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  cards.forEach(c => { c.classList.remove('is-visible'); io.observe(c); });
}

// ── RENDER ────────────────────────────────────────────────────────────────────

function renderArticles() {
  const filtered  = getFiltered();
  const toShow    = filtered.slice(0, state.visible);
  const listEl    = document.getElementById('articles-list');
  const noRes     = document.getElementById('no-results');
  const loadBtn   = document.getElementById('load-more');
  const countEl   = document.getElementById('article-count');
  const catStatus = document.getElementById('cat-status');
  const crtCount  = document.getElementById('crt-count');

  const total = filtered.length;
  countEl.textContent = `${total} article${total !== 1 ? 's' : ''}`;
  if (catStatus) catStatus.textContent = state.category + (state.tag ? ` #${state.tag}` : '');
  if (crtCount)  crtCount.textContent  = total;

  if (total === 0) {
    listEl.innerHTML = '';
    noRes.hidden = false;
    loadBtn.hidden = true;
    return;
  }

  noRes.hidden = true;

  listEl.innerHTML = toShow.map(a => `
    <article class="article-card" data-id="${a.id}">
      <a href="article.html?id=${a.id}" class="article-title">${escapeHTML(a.title)}</a>
      <div class="article-meta">
        <span>${escapeHTML(a.dateStr)}</span>
        <span class="meta-dot">·</span>
        <span class="badge badge-${a.category}">${escapeHTML(a.category)}</span>
        <span class="meta-dot">·</span>
        <span>${escapeHTML(a.readTime)}</span>
      </div>
      <p class="article-excerpt">${escapeHTML(a.excerpt)}</p>
      <a href="article.html?id=${a.id}" class="article-more">more</a>
    </article>
  `).join('');

  loadBtn.hidden = state.visible >= total;
  requestAnimationFrame(revealCards);
}

// ── TAG CLOUD ─────────────────────────────────────────────────────────────────

function buildTagCloud() {
  const tagCounts = {};
  articles.forEach(a => a.tags.forEach(t => { tagCounts[t] = (tagCounts[t] || 0) + 1; }));
  const sorted = Object.entries(tagCounts).sort((a,b) => b[1]-a[1]).slice(0, 18);
  const cloud = document.getElementById('tag-cloud');
  if (!cloud) return;
  cloud.innerHTML = sorted.map(([tag]) =>
    `<button class="tag-pill" data-tag="${tag}">#${tag}</button>`
  ).join('');

  cloud.addEventListener('click', e => {
    const pill = e.target.closest('.tag-pill');
    if (!pill) return;
    const tag = pill.dataset.tag;
    if (state.tag === tag) {
      state.tag = '';
      pill.classList.remove('active');
    } else {
      state.tag = tag;
      cloud.querySelectorAll('.tag-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    }
    state.visible = PAGE_SIZE;
    renderArticles();
  });
}

// ── ACCORDION ─────────────────────────────────────────────────────────────────

document.querySelectorAll('.accordion-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item   = trigger.closest('.accordion-item');
    const isOpen = item.classList.contains('is-open');
    // close siblings
    document.querySelectorAll('.accordion-item.is-open').forEach(i => i.classList.remove('is-open'));
    if (!isOpen) item.classList.add('is-open');
  });
});

// ── CLI BOOT STRIP ────────────────────────────────────────────────────────────

function runCliBoot() {
  const outEl = document.getElementById('cli-out');
  if (!outEl) return;
  const lines = [
    'inBeta v3.0 initialising...',
    'loading article index... OK',
    `indexed ${articles.length} entries`,
    'search index: ready',
    'system: nominal — welcome back'
  ];
  let li = 0;
  function nextLine() {
    if (li >= lines.length) { return; }
    const line = lines[li++];
    let ci = 0;
    function typeChar() {
      outEl.textContent = line.slice(0, ci + 1);
      ci++;
      if (ci < line.length) {
        setTimeout(typeChar, 22);
      } else {
        setTimeout(nextLine, 400);
      }
    }
    typeChar();
  }
  nextLine();
}

// ── PROGRESS BAR (index panel) ────────────────────────────────────────────────

function runIndexProgress() {
  const fill  = document.getElementById('index-fill');
  const label = document.getElementById('index-label');
  if (!fill || !label) return;

  let pct = 0;
  const stages = ['SCANNING...','PARSING...','INDEXING...','OPTIMISING...','READY'];
  const iv = setInterval(() => {
    pct += Math.random() * 15 + 5;
    if (pct >= 100) {
      pct = 100;
      fill.style.width = '100%';
      label.textContent = '✓ INDEX COMPLETE';
      clearInterval(iv);
      return;
    }
    fill.style.width = pct + '%';
    const idx = Math.floor(pct / 20);
    label.textContent = stages[Math.min(idx, stages.length - 1)] + ' ' + Math.floor(pct) + '%';
  }, 120);
}

// ── SEARCH ────────────────────────────────────────────────────────────────────

const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');

searchInput.addEventListener('input', () => {
  state.search  = searchInput.value;
  state.visible = PAGE_SIZE;
  searchClear.hidden = !state.search;
  renderArticles();
});

searchClear.addEventListener('click', () => {
  searchInput.value = '';
  state.search = '';
  state.visible = PAGE_SIZE;
  searchClear.hidden = true;
  searchInput.focus();
  renderArticles();
});

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
});

// ── CATEGORIES ────────────────────────────────────────────────────────────────

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.category = btn.dataset.cat;
    state.tag      = '';
    state.visible  = PAGE_SIZE;
    // clear tag pills
    document.querySelectorAll('.tag-pill').forEach(p => p.classList.remove('active'));
    renderArticles();
  });
});

// ── LOAD MORE ─────────────────────────────────────────────────────────────────

document.getElementById('load-more').addEventListener('click', () => {
  const prev = state.visible;
  state.visible += LOAD_MORE_N;
  renderArticles();
  const cards = document.querySelectorAll('.article-card');
  if (cards[prev]) cards[prev].scrollIntoView({ behavior: 'smooth', block: 'start' });
});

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
  const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  toast(next === 'dark' ? 'Dark mode on' : 'Light mode on', 'ok');
});

// ── MODAL ─────────────────────────────────────────────────────────────────────

const overlay      = document.getElementById('modal-overlay');
const modalClose   = document.getElementById('modal-close');
const subscribeBtn = document.getElementById('subscribe-btn');
const modalForm    = document.getElementById('modal-form');
const modalEmail   = document.getElementById('modal-email');
const modalSubmit  = document.getElementById('modal-submit');
const modalSuccess = document.getElementById('modal-success');

function openModal() {
  overlay.hidden = false;
  requestAnimationFrame(() => {
    overlay.classList.add('is-open');
    setTimeout(() => modalEmail.focus(), 60);
  });
}

function closeModal() {
  overlay.classList.remove('is-open');
  setTimeout(() => {
    overlay.hidden = true;
    modalEmail.value = '';
    modalSuccess.hidden = true;
    modalForm.hidden = false;
  }, 200);
}

subscribeBtn.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !overlay.hidden) closeModal(); });

modalSubmit.addEventListener('click', () => {
  const email = modalEmail.value.trim();
  if (!email || !email.includes('@')) {
    modalEmail.style.borderBottomColor = '#D94F3D';
    setTimeout(() => { modalEmail.style.borderBottomColor = ''; }, 1200);
    modalEmail.focus();
    return;
  }
  modalForm.hidden = true;
  modalSuccess.hidden = false;
  toast('✓ Subscribed! Welcome to inBeta.', 'ok');
  setTimeout(() => closeModal(), 2000);
});

modalEmail.addEventListener('keydown', e => { if (e.key === 'Enter') modalSubmit.click(); });

// ── DATE ──────────────────────────────────────────────────────────────────────

const crtDate = document.getElementById('crt-date');
if (crtDate) crtDate.textContent = new Date().toISOString().slice(0,10);

// ── INIT ──────────────────────────────────────────────────────────────────────

// Pre-filter by ?tag= if coming from article page
const urlTag = new URLSearchParams(window.location.search).get('tag');
if (urlTag) {
  state.tag = urlTag;
}

buildTagCloud();

// Reflect active tag in cloud after it's built
if (urlTag) {
  const pill = document.querySelector(`.tag-pill[data-tag="${CSS.escape(urlTag)}"]`);
  if (pill) pill.classList.add('active');
}

renderArticles();
runCliBoot();
runIndexProgress();
