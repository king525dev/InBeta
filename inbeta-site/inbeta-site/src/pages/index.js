/**
 * Homepage — the inBeta blog index.
 * Layout follows the original index.html: search, categories, tag cloud,
 * article feed with Load More, and a newsletter modal.
 * Posts come from the inbeta-blog-index plugin (your /blog front matter).
 */
import React, {useEffect, useMemo, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';

const PAGE_SIZE = 6;
const LOAD_MORE_N = 4;
const TAG_LIMIT = 18;

const CATEGORIES = [
  {id: 'all', label: 'All'},
  {id: 'notes', label: 'Notes'},
  {id: 'essay', label: 'Essay'},
  {id: 'tutorial', label: 'Tutorial'},
];

function matches(post, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    post.title.toLowerCase().includes(q) ||
    post.excerpt.toLowerCase().includes(q) ||
    post.category.includes(q) ||
    post.tags.some((t) => t.includes(q))
  );
}

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.707 20.293l-5.387-5.387A8 8 0 1 0 4.686 4.686a8 8 0 0 0 10.22 11.634l5.387 5.387a1 1 0 0 0 1.414-1.414zM6.1 6.1a6 6 0 1 1 8.485 8.485A6 6 0 0 1 6.1 6.1z" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
    </svg>
  );
}

function SubscribeModal({onClose}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (!done) return undefined;
    const t = setTimeout(onClose, 2000);
    return () => clearTimeout(t);
  }, [done, onClose]);

  function submit(e) {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError(true);
      return;
    }
    setDone(true);
  }

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        <div className="modal-winbar">
          <div className="modal-winbar-dots">
            <span className="sidebar-dot sidebar-dot-r" />
            <span className="sidebar-dot sidebar-dot-g" />
            <span className="sidebar-dot sidebar-dot-b" />
          </div>
          <span className="modal-winbar-title" id="modal-title">newsletter.subscribe</span>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="modal-body">
          <p className="modal-title">✉️ stay in the loop</p>
          {done ? (
            <p className="modal-success">✓ You're subscribed. Welcome.</p>
          ) : (
            <>
              <p className="modal-sub">Get the latest articles delivered to your inbox. No spam, ever.</p>
              <form className="modal-form" onSubmit={submit} noValidate>
                <input
                  type="email"
                  className={`modal-email${error ? ' is-error' : ''}`}
                  placeholder="you@example.com"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(false);
                  }}
                  autoFocus
                />
                <button type="submit" className="modal-submit">Subscribe</button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const {posts = []} = usePluginData('inbeta-blog-index') || {};

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [tag, setTag] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const searchRef = useRef(null);

  // Pre-filter when arriving from an article's tag link (/?tag=awk)
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('tag');
    if (t) setTag(t.toLowerCase());
  }, []);

  // Ctrl+K / Cmd+K focuses search
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const tagCloud = useMemo(() => {
    const counts = {};
    posts.forEach((p) => p.tags.forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, TAG_LIMIT)
      .map(([name]) => name);
  }, [posts]);

  const filtered = useMemo(
    () =>
      posts.filter(
        (p) =>
          (category === 'all' || p.category === category) &&
          (!tag || p.tags.includes(tag)) &&
          matches(p, query),
      ),
    [posts, category, tag, query],
  );

  const shown = filtered.slice(0, visible);
  const total = filtered.length;

  function pickCategory(id) {
    setCategory(id);
    setTag('');
    setVisible(PAGE_SIZE);
  }

  function toggleTag(name) {
    setTag((current) => (current === name ? '' : name));
    setVisible(PAGE_SIZE);
  }

  return (
    <Layout title="inBeta" description="Notes, essays and tutorials on software and systems.">
      <div className="ib-page">
        <div className="ib-container">
          <div className="search-row">
            <div className="search-wrap">
              <span className="search-icon"><SearchIcon /></span>
              <input
                ref={searchRef}
                type="text"
                className="search-input"
                placeholder="Search articles…"
                aria-label="Search articles"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
              />
              {query && (
                <button
                  className="search-clear"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery('');
                    setVisible(PAGE_SIZE);
                    searchRef.current?.focus();
                  }}>
                  <ClearIcon />
                </button>
              )}
              <kbd className="search-kbd" aria-hidden="true">Ctrl K</kbd>
            </div>
          </div>

          <div className="grid-layout">
            <section className="feed" aria-live="polite" aria-label="Articles">
              <div className="feed-header">
                <span className="feed-count">{total} article{total !== 1 ? 's' : ''}</span>
                <span className="feed-prompt">inBeta:~$</span>
              </div>

              {shown.map((p) => (
                <article key={p.slug} className="article-card">
                  <Link to={p.permalink} className="article-title">{p.title}</Link>
                  <div className="article-meta">
                    <span>{p.dateStr}</span>
                    <span className="meta-dot">·</span>
                    <span className={`badge badge-${p.category}`}>{p.category}</span>
                    <span className="meta-dot">·</span>
                    <span>{p.readTime}</span>
                  </div>
                  <p className="article-excerpt">{p.excerpt}</p>
                  <Link to={p.permalink} className="article-more">more</Link>
                </article>
              ))}

              {total === 0 && (
                <div className="no-results">
                  <span className="no-results-icon" aria-hidden="true">␀</span>
                  <p className="no-results-title">No results found</p>
                  <p className="no-results-msg">Try a different search term or category.</p>
                </div>
              )}

              {visible < total && (
                <div className="load-more-wrap">
                  <button className="load-more-btn" onClick={() => setVisible((v) => v + LOAD_MORE_N)}>
                    Load More
                  </button>
                </div>
              )}
            </section>

            <aside className="sidebar" aria-label="Filters">
              <div className="sidebar-section">
                <div className="sidebar-winbar">
                  <div className="sidebar-dots">
                    <span className="sidebar-dot sidebar-dot-r" />
                    <span className="sidebar-dot sidebar-dot-g" />
                    <span className="sidebar-dot sidebar-dot-b" />
                  </div>
                  <span className="sidebar-label">// categories</span>
                </div>
                <div className="cat-list" role="group" aria-label="Filter by category">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      className={`cat-btn${category === c.id ? ' active' : ''}`}
                      onClick={() => pickCategory(c.id)}>
                      {c.label}
                    </button>
                  ))}
                </div>
                <div className="sidebar-status">
                  STATUS: OK &nbsp;|&nbsp; {category}{tag ? ` #${tag}` : ''}
                </div>
              </div>

              <div className="sidebar-section">
                <div className="sidebar-winbar">
                  <div className="sidebar-dots">
                    <span className="sidebar-dot sidebar-dot-r" />
                    <span className="sidebar-dot sidebar-dot-g" />
                    <span className="sidebar-dot sidebar-dot-b" />
                  </div>
                  <span className="sidebar-label">// tags</span>
                </div>
                <div className="tag-cloud">
                  {tagCloud.map((t) => (
                    <button
                      key={t}
                      className={`tag-pill${tag === t ? ' active' : ''}`}
                      aria-pressed={tag === t}
                      onClick={() => toggleTag(t)}>
                      #{t}
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <div className="subscribe-row">
            <button className="subscribe-btn" onClick={() => setSubscribeOpen(true)}>Subscribe</button>
          </div>
        </div>
      </div>

      {subscribeOpen && <SubscribeModal onClose={() => setSubscribeOpen(false)} />}
    </Layout>
  );
}
