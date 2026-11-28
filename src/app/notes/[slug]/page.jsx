import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import CopyCode from "../../../views/CopyCode";
import { serverFetch } from "../../../lib/serverFetch";
import { fetchNotes } from "../../../lib/fetchNotes";
import { noteDate, readingTime } from "../../../lib/notes";

const fetchNote = cache(slug => serverFetch(`/api/blogs/${encodeURIComponent(slug)}`));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const note = await fetchNote(slug);
  if (!note) return {};
  const url = `/notes/${encodeURIComponent(slug)}`;
  const title = note.seoTitle || note.title;
  const description = note.seoDescription || note.excerpt;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, ...(note.image && { images: [{ url: note.image, alt: note.imageAlt || "" }] }) },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const [note, listing] = await Promise.all([fetchNote(slug), fetchNotes()]);
  if (!note?.title) notFound();
  const notes = Array.isArray(listing) ? listing : [];
  const index = notes.findIndex(item => item.slug === slug);
  const neighbors = index < 0 ? [] : [["Previous", notes[index + 1]], ["Next", notes[index - 1]]];
  const related = notes.filter(item => item.slug !== slug && item.category === note.category).slice(0, 3);
  const headings = [];
  function collectHeadings() {
    return tree => {
      for (const node of tree.children) {
        if (node.tagName === "h2" || node.tagName === "h3") {
          headings.push({ id: node.properties.id, label: node.children.map(child => child.value ?? child.children?.map(part => part.value).join("") ?? "").join("") });
        }
      }
    };
  }
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: note.title, description: note.excerpt,
    datePublished: note.publishedAt || note.createdAt,
    author: { "@type": "Person", name: note.author || "Saksham Khadka" },
  };
  return <article className="site-shell editorial journal">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <header>
      <Link className="text-link" href="/notes">Back to notes</Link>
      <p className="eyebrow article-meta">{[note.category, noteDate(note), readingTime(note)].filter(Boolean).join(" · ")}</p>
      <h1 className="display" data-hero-line>{note.title}</h1>
      {note.excerpt && <p className="editorial-lead">{note.excerpt}</p>}
    </header>
    {note.image && <img className="article-cover" src={note.image} alt={note.imageAlt || ""} />}
    <ArticleBody content={note.content} headings={headings} collectHeadings={collectHeadings} />
    {related.length > 0 && <section className="editorial-section"><h2>Related notes</h2><ul>{related.map(item => <li key={item.slug}><Link className="text-link" href={`/notes/${encodeURIComponent(item.slug)}`}>{item.title}</Link></li>)}</ul></section>}
    <nav className="editorial-links" aria-label="Adjacent notes">
      {neighbors.map(([label, item]) => item && <Link key={label} className="text-link" href={`/notes/${encodeURIComponent(item.slug)}`}>{label} · {item.title}</Link>)}
    </nav>
  </article>;
}

function ArticleBody({ content, headings, collectHeadings }) {
  const body = Markdown({
    children: content ?? "",
    rehypePlugins: [rehypeSlug, collectHeadings, rehypeHighlight],
    components: {
      h1: ({ children, id }) => <h2 id={id}>{children}</h2>,
      pre: ({ children }) => <CopyCode>{children}</CopyCode>,
      img: ({ src, alt, title }) => <span className="article-figure"><img src={src} alt={alt ?? ""} loading="lazy" />{title && <span className="article-caption">{title}</span>}</span>,
    },
  });
  return <>
    {headings.length >= 3 && <nav className="article-toc" aria-label="On this page"><h2>On this page</h2><ul>{headings.map(({ id, label }) => <li key={id}><a className="text-link" href={`#${id}`}>{label}</a></li>)}</ul></nav>}
    <div className="article-body">{body}</div>
  </>;
}
