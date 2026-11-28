import { fetchNotes } from "../lib/fetchNotes";

const site = "https://saksham-profile.vercel.app";

export default async function sitemap() {
  const notes = await fetchNotes();
  return [
    ...["/", "/about", "/project", "/expertise", "/notes", "/gallery", "/contact", "/playground"].map(path => ({ url: site + path })),
    ...(notes ?? []).filter(note => note.slug).map(note => ({
      url: `${site}/notes/${encodeURIComponent(note.slug)}`,
      lastModified: note.updatedAt || note.createdAt,
    })),
  ];
}
