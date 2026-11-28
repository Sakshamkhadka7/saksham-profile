import NotesIndex from "../../views/NotesIndex";
import { fetchNotes } from "../../lib/fetchNotes";
import { Suspense } from "react";

export const metadata = {
  title: "Blogs",
  description: "Technical notes and experiments by Saksham Khadka.",
  alternates: { canonical: "/notes" },
};

async function PublishedNotes() {
  return <NotesIndex notes={await fetchNotes()} />;
}

export default function NotesPage() {
  return <Suspense fallback={<div className="site-shell editorial"><p role="status">Loading notes…</p></div>}>
    <PublishedNotes />
  </Suspense>;
}
