/* ═══════════════════════════════════════════
   inBeta — Blog App JS
   ═══════════════════════════════════════════ */

'use strict';

// ── DATA ──────────────────────────────────────────────────────────────────────

const articles = [
     {
          id: 1,
          title: "Building a Zettelkasten with Plain Text Files",
          date: new Date("2025-03-14"),
          dateStr: "March 14, 2025",
          category: "notes",
          readTime: "5 min read",
          excerpt: "After years of wrestling with fancy note-taking apps, I moved everything into Markdown files managed by a single shell script. Here's the system that finally stuck.",
          tags: ["productivity", "tools", "notes", "plaintext"]
     },
     {
          id: 2,
          title: "Why Every Developer Should Learn AWK",
          date: new Date("2025-03-02"),
          dateStr: "March 2, 2025",
          category: "tutorial",
          readTime: "11 min read",
          excerpt: "AWK is a 50-year-old text-processing language that still ships on every Unix system. Learn its three-part rule model and you'll stop reaching for Python just to count CSV columns.",
          tags: ["awk", "shell", "unix", "tutorial"]
     },
     {
          id: 3,
          title: "The Paradox of Optimised Slowness",
          date: new Date("2025-02-22"),
          dateStr: "February 22, 2025",
          category: "essay",
          readTime: "8 min read",
          excerpt: "Removing friction from creative work often removes the resistance that made the work meaningful. A case against the second-brain productivity cult.",
          tags: ["productivity", "creativity", "philosophy"]
     },
     {
          id: 4,
          title: "CSS Grid Mental Models You Actually Need",
          date: new Date("2025-02-12"),
          dateStr: "February 12, 2025",
          category: "tutorial",
          readTime: "9 min read",
          excerpt: "Most Grid tutorials throw all 18 properties at you at once. This one starts with two concepts — tracks and placement — and builds everything else from there.",
          tags: ["css", "web", "frontend", "tutorial"]
     },
     {
          id: 5,
          title: "Reading List: Systems Thinking for Engineers",
          date: new Date("2025-02-05"),
          dateStr: "February 5, 2025",
          category: "notes",
          readTime: "4 min read",
          excerpt: "Six books that changed how I debug distributed systems and design APIs. Annotated with the specific idea I keep returning to from each.",
          tags: ["books", "systems", "engineering", "notes"]
     },
     {
          id: 6,
          title: "On the Aesthetics of Error Messages",
          date: new Date("2025-01-28"),
          dateStr: "January 28, 2025",
          category: "essay",
          readTime: "6 min read",
          excerpt: "Good error messages are a form of care. They assume a confused human, not a broken machine. A tour through the best and worst of error UX in developer tooling.",
          tags: ["ux", "developer-experience", "writing"]
     },
     {
          id: 7,
          title: "Setting Up a Self-Hosted RSS Reader in 30 Minutes",
          date: new Date("2025-01-19"),
          dateStr: "January 19, 2025",
          category: "tutorial",
          readTime: "10 min read",
          excerpt: "Miniflux on a $4 VPS, behind Caddy with automatic HTTPS. The complete walkthrough including the two config options the docs bury on page three.",
          tags: ["rss", "self-hosting", "linux", "tutorial"]
     },
     {
          id: 8,
          title: "Notes on Learning Rust After a Decade of Python",
          date: new Date("2025-01-10"),
          dateStr: "January 10, 2025",
          category: "notes",
          readTime: "7 min read",
          excerpt: "The borrow checker is not the hard part. The hard part is unlearning the assumption that the garbage collector is someone else's problem.",
          tags: ["rust", "python", "learning", "systems"]
     },
     {
          id: 9,
          title: "Terminals Are Not Retro, They're Efficient",
          date: new Date("2024-12-30"),
          dateStr: "December 30, 2024",
          category: "essay",
          readTime: "5 min read",
          excerpt: "The aesthetic appeal of terminal interfaces isn't nostalgia. It's density, composability, and the honesty of showing you exactly what's happening.",
          tags: ["terminal", "productivity", "tools", "philosophy"]
     },
     {
          id: 10,
          title: "Git Internals You Should Actually Know",
          date: new Date("2024-12-18"),
          dateStr: "December 18, 2024",
          category: "tutorial",
          readTime: "13 min read",
          excerpt: "Git's content-addressable storage model explains every confusing command. Once you understand commits as snapshots of a tree of blobs, rebasing stops being scary.",
          tags: ["git", "version-control", "tutorial", "internals"]
     },
     {
          id: 11,
          title: "How I Structure Every Technical Blog Post",
          date: new Date("2024-12-05"),
          dateStr: "December 5, 2024",
          category: "notes",
          readTime: "3 min read",
          excerpt: "One problem, one discovery, one takeaway. The three-act structure that keeps my drafts from turning into documentation.",
          tags: ["writing", "blogging", "notes", "process"]
     },
     {
          id: 12,
          title: "Against 10x Developer Culture",
          date: new Date("2024-11-22"),
          dateStr: "November 22, 2024",
          category: "essay",
          readTime: "9 min read",
          excerpt: "The 10x developer myth celebrates individual output while ignoring the systems that constrain it. What we actually want are 10x teams — and those look very different.",
          tags: ["culture", "teams", "software-engineering", "essay"]
     }
].sort((a, b) => b.date - a.date);

// ── STATE ──────────────────────────────────────────────────────────────────────

const PAGE_SIZE = 6;
const LOAD_MORE_N = 4;

let state = {
     search: '',
     category: 'all',
     visible: PAGE_SIZE,
};

// ── HELPERS ───────────────────────────────────────────────────────────────────

function badgeClass(cat) {
     return `badge badge-${cat}`;
}

function escapeHTML(str) {
     return str
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
}

function matchesSearch(article, q) {
     if (!q) return true;
     const lower = q.toLowerCase();
     return (
          article.title.toLowerCase().includes(lower) ||
          article.excerpt.toLowerCase().includes(lower) ||
          article.category.toLowerCase().includes(lower) ||
          article.tags.some(t => t.toLowerCase().includes(lower))
     );
}

function getFiltered() {
     return articles.filter(a => {
          const catOk = state.category === 'all' || a.category === state.category;
          const srchOk = matchesSearch(a, state.search);
          return catOk && srchOk;
     });
}

// ── RENDER ────────────────────────────────────────────────────────────────────

function renderArticles() {
     const filtered = getFiltered();
     const toShow = filtered.slice(0, state.visible);
     const listEl = document.getElementById('articles-list');
     const noRes = document.getElementById('no-results');
     const loadBtn = document.getElementById('load-more');
     const countEl = document.getElementById('article-count');

     const total = filtered.length;
     countEl.textContent = `${total} article${total !== 1 ? 's' : ''}`;

     if (total === 0) {
          listEl.innerHTML = '';
          noRes.hidden = false;
          loadBtn.hidden = true;
          return;
     }

     noRes.hidden = true;

     listEl.innerHTML = toShow.map(a => `
    <article class="article-card" data-id="${a.id}">
      <a href="#" class="article-title">${escapeHTML(a.title)}</a>
      <div class="article-meta">
        <span>${escapeHTML(a.dateStr)}</span>
        <span class="meta-dot">·</span>
        <span class="${badgeClass(a.category)}">${escapeHTML(a.category)}</span>
        <span class="meta-dot">·</span>
        <span>${escapeHTML(a.readTime)}</span>
      </div>
      <p class="article-excerpt">${escapeHTML(a.excerpt)}</p>
      <a href="#" class="article-more">more…</a>
    </article>
  `).join('');

     loadBtn.hidden = state.visible >= total;
}

// ── EVENTS ────────────────────────────────────────────────────────────────────

// Search
const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');

searchInput.addEventListener('input', () => {
     state.search = searchInput.value;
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

// Ctrl+K / Cmd+K
document.addEventListener('keydown', e => {
     if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
          e.preventDefault();
          searchInput.focus();
          searchInput.select();
     }
     if (e.key === 'Escape' && document.activeElement === searchInput) {
          searchInput.blur();
     }
});

// Category buttons
document.querySelectorAll('.cat-btn').forEach(btn => {
     btn.addEventListener('click', () => {
          document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          state.category = btn.dataset.cat;
          state.visible = PAGE_SIZE;
          renderArticles();
     });
});

// Load More
document.getElementById('load-more').addEventListener('click', () => {
     state.visible += LOAD_MORE_N;
     renderArticles();
     // Scroll to newly visible article
     const cards = document.querySelectorAll('.article-card');
     const idx = state.visible - LOAD_MORE_N;
     if (cards[idx]) cards[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ── MODAL ─────────────────────────────────────────────────────────────────────

const overlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const subscribeBtn = document.getElementById('subscribe-btn');
const modalForm = document.getElementById('modal-form');
const modalEmail = document.getElementById('modal-email');
const modalSubmit = document.getElementById('modal-submit');
const modalSuccess = document.getElementById('modal-success');

function openModal() {
     overlay.hidden = false;
     setTimeout(() => modalEmail.focus(), 50);
}

function closeModal() {
     overlay.hidden = true;
     modalEmail.value = '';
     modalSuccess.hidden = true;
     modalForm.hidden = false;
}

subscribeBtn.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);

overlay.addEventListener('click', e => {
     if (e.target === overlay) closeModal();
});

document.addEventListener('keydown', e => {
     if (e.key === 'Escape' && !overlay.hidden) closeModal();
});

modalSubmit.addEventListener('click', () => {
     const email = modalEmail.value.trim();
     if (!email || !email.includes('@')) {
          modalEmail.focus();
          modalEmail.style.borderColor = '#ef4444';
          setTimeout(() => { modalEmail.style.borderColor = ''; }, 1200);
          return;
     }
     modalForm.hidden = true;
     modalSuccess.hidden = false;
     setTimeout(() => closeModal(), 2000);
});

// Allow Enter to submit in modal
modalEmail.addEventListener('keydown', e => {
     if (e.key === 'Enter') modalSubmit.click();
});

// ── INIT ──────────────────────────────────────────────────────────────────────

renderArticles();