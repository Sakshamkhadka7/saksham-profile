import { cache } from "react";
import { serverFetch } from "./serverFetch";

export const fetchNotes = cache(async () => {
  const first = await serverFetch("/api/blogs?limit=50", { unwrap: false });
  if (!Array.isArray(first?.data)) return null;
  const notes = [...first.data];
  for (let page = 2; page <= first.pages; page++) {
    const response = await serverFetch(`/api/blogs?limit=50&page=${page}`, { unwrap: false });
    if (!Array.isArray(response?.data)) return null;
    notes.push(...response.data);
  }
  return notes.sort((a, b) => Date.parse(b.publishedAt || b.createdAt) - Date.parse(a.publishedAt || a.createdAt));
});
