"use client";

import { useState } from "react";
import Link from "next/link";
import { noteDate, readingTime } from "../lib/notes";

export default function NotesIndex({ notes }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [order, setOrder] = useState("newest");
  const categories = [...new Set(notes?.map(note => note.category).filter(Boolean))].sort();
  const filtered = (notes ?? []).filter(note =>
    (!category || note.category === category) &&
    [note.title, note.excerpt, note.category, ...(note.tags ?? [])].join(" ").toLowerCase().includes(search.trim().toLowerCase())
  ).sort((a, b) => {
    const difference = Date.parse(b.publishedAt || b.createdAt) - Date.parse(a.publishedAt || a.createdAt);
    return order === "newest" ? difference : -difference;
  });
  return <div className="site-shell editorial journal">
    <header>
      <h1 className="display" data-hero-line>Blogs</h1>
      <p className="editorial-lead">Lessons, experiments and technical discoveries from building software.</p>
    </header>
    <div className="journal-controls editorial-form">
      <label>Search notes<input type="search" value={search} onChange={event => setSearch(event.target.value)} /></label>
      <label>Category<select value={category} onChange={event => setCategory(event.target.value)}>
        <option value="">All categories</option>
        {categories.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <label>Sort<select value={order} onChange={event => setOrder(event.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>
    </div>
    <div>
      {filtered.map(note => <article className="editorial-row" key={note.slug} data-reveal>
        <p className="muted">{noteDate(note)}</p>
        <div><p className="eyebrow">{[note.category, readingTime(note)].filter(Boolean).join(" · ")}</p>
          <h2><Link href={`/notes/${encodeURIComponent(note.slug)}`}>{note.title}</Link></h2>
          <p>{note.excerpt}</p>
          <Link className="text-link" href={`/notes/${encodeURIComponent(note.slug)}`} aria-label={`Read ${note.title}`}>Read note</Link>
        </div>
      </article>)}
      {!filtered.length && <p role="status">{!notes ? "The journal is temporarily unavailable." : notes.length ? "No notes match your filters." : "No notes have been published yet."}</p>}
    </div>
  </div>;
}
