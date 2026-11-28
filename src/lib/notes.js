const dateFormatter = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

export function noteDate(note) {
  const date = new Date(note.publishedAt || note.createdAt);
  return Number.isNaN(date.getTime()) ? "" : dateFormatter.format(date);
}

export function readingTime(note) {
  return note.readTime || (note.content
    ? `${Math.max(1, Math.ceil(note.content.trim().split(/\s+/).length / 220))} min read`
    : "");
}
