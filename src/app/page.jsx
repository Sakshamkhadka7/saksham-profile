import Home from "../views/Home";
import Link from "next/link";
import { serverFetch } from "../lib/serverFetch";

export const metadata = {
  title: "Saksham Khadka | MERN Stack Developer Nepal",
  description: "Hi, I'm Saksham Khadka — a MERN Stack Developer from Kathmandu, Nepal. I build full-stack web apps using React, Node.js, Express, and MongoDB. Available for freelance.",
  keywords: "Saksham Khadka, MERN Stack Developer Nepal, Full Stack Developer Kathmandu, React Developer Nepal, Node.js Developer Nepal",
  alternates: { canonical: "https://saksham-profile.vercel.app/" },
  openGraph: { title: "Saksham Khadka | MERN Stack Developer Nepal", url: "https://saksham-profile.vercel.app/" },
};

export default async function HomePage() {
  const [raw, about] = await Promise.all([serverFetch("/api/projects", { revalidate: 60 }), serverFetch("/api/about")]);
  const projects = Array.isArray(raw) ? raw.slice(0, 2) : [];
  return <>
    <Home initialProjects={projects} profile={about?.profile || {}} />
    <nav className="site-shell site-directory" aria-label="Explore the portfolio">
      <Link className="text-link" href="/about">About</Link>
      <Link className="text-link" href="/expertise">Skills</Link>
      <Link className="text-link" href="/notes">Blogs</Link>
      <Link className="text-link" href="/gallery">Gallery</Link>
      <Link className="text-link" href="/playground">API Playground</Link>
      <Link className="text-link" href="/contact">Contact</Link>
    </nav>
  </>;
}
