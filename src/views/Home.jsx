"use client";

import Link from "next/link";
import { externalUrl } from "../lib/externalUrl";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const fallbackProjects = [{ title: "Portfolio platform", description: "A full-stack publishing system for projects, writing, skills, and enquiries—supported by a dedicated admin workspace.", techStack: ["Next.js", "Node.js", "MongoDB"], image: "/assets/sakshamport.jpeg" }];

function ProjectRow({ project, index }) {
  const liveUrl = externalUrl(project.liveUrl);
  const githubUrl = externalUrl(project.githubUrl);
  const copy = project.excerpt || project.description || "A selected full-stack project.";
  return <article className="project-row" data-reveal>
    <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
    <div className="project-visual" data-image-reveal>{project.image ? <img src={project.image} alt={`${project.title} interface`} loading="lazy" /> : <div className="project-placeholder">{project.title?.slice(0, 1)}</div>}</div>
    <div className="project-info"><div><h3>{project.title}</h3><p>{copy}</p><div className="project-tech">{(project.techStack || project.tags || []).join(" · ")}</div></div><div className="project-links">{liveUrl && <a className="text-link" href={liveUrl} target="_blank" rel="noopener noreferrer">View live</a>}{githubUrl && <a className="text-link" href={githubUrl} target="_blank" rel="noopener noreferrer">Source</a>}</div></div>
  </article>;
}

function InteractivePortrait({ name }) {
  const portrait = useRef(null);
  const image = useRef(null);
  const drag = useRef(null);
  const reducedMotion = useRef(false);

  useLayoutEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => gsap.killTweensOf(image.current);
  }, []);

  const release = event => {
    if (!drag.current || event.pointerId !== drag.current.id) return;
    drag.current = null;
    const target = portrait.current;
    target?.classList.remove("is-dragging");
    if (target?.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
    gsap.to(image.current, { rotateX: 0, rotateY: 0, duration: 1.05, ease: "elastic.out(1, .45)", overwrite: true });
  };

  return <button
    ref={portrait}
    className="hero-portrait-wrap"
    type="button"
    data-hero-portrait
    aria-label="Drag portrait to rotate"
    onPointerDown={event => {
      if (reducedMotion.current || (event.pointerType === "mouse" && event.button !== 0)) return;
      drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.classList.add("is-dragging");
    }}
    onPointerMove={event => {
      const start = drag.current;
      if (!start || event.pointerId !== start.id) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      const rotateY = gsap.utils.clamp(-30, 30, ((event.clientX - start.x) / bounds.width) * 70);
      const rotateX = gsap.utils.clamp(-10, 10, ((start.y - event.clientY) / bounds.height) * 32);
      gsap.to(image.current, { rotateX, rotateY, duration: .2, ease: "power2.out", overwrite: "auto" });
    }}
    onPointerUp={release}
    onPointerCancel={release}
    onLostPointerCapture={release}
  >
    <img ref={image} className="hero-portrait" data-hero-portrait-image src="/assets/saksham-hero-cutout.webp" alt={`${name}, Full Stack Developer`} width="1086" height="1448" fetchPriority="high" draggable="false" />
  </button>;
}

export default function Home({ initialProjects = [], profile = {} }) {
  const projects = (Array.isArray(initialProjects) && initialProjects.length ? initialProjects : fallbackProjects).slice(0, 3);
  const name = profile.name || "Saksham Khadka";
  return <>
    <section className="hero" data-home-hero>
      <div className="site-shell hero-stage">
        <div className="hero-copy">
          <span className="eyebrow hero-kicker" data-hero-line>Design. Develop. Create.</span>
          <h1 className="display hero-title">{profile.heroHeading ? <span data-hero-line>{profile.heroHeading}</span> : <><span data-hero-line>Full Stack</span><span data-hero-line>Developer.</span></>}</h1>
          <div className="hero-aside" data-hero-aside><p>{profile.heroDescription || `I’m ${name}. I build web applications across the interface, API and database.`}</p><div className="hero-actions"><Link className="button-solid" href="/project">Selected work</Link><Link className="text-link" href="/contact">Start a conversation</Link></div></div>
        </div>
        <div className="hero-name" aria-hidden="true" data-hero-name><span>SAKSHAM</span><span>KHADKA</span></div>
        <InteractivePortrait name={name} />
        <div className="hero-foot eyebrow"><span>BCSIT · 2024—2028</span><span>Kathmandu, Nepal</span><span>React · Node · MongoDB</span></div>
      </div>
    </section>
    <section className="site-shell home-intro"><span className="eyebrow" data-reveal>01 / Practice</span><p className="intro-copy" data-reveal>I’m interested in the whole system: how an interface <em>feels</em>, how the data moves, and how the product holds up after launch.</p></section>
    <section className="portrait-band"><div className="portrait-copy"><span className="eyebrow">Developer / student / maker</span><h2 className="display" data-reveal>Built from both sides.</h2><p>Frontend craft and backend structure are not separate concerns. The strongest work makes both feel inevitable.</p></div><div className="portrait-image" data-image-reveal><img src={profile.photo || "/assets/sakshamport2.jpeg"} alt={name} /></div></section>
    <section className="site-shell"><header className="section-head"><div><span className="eyebrow">02 / Selected work</span></div><div><h2 className="display" data-reveal>Projects.</h2><p className="section-head-copy muted" data-reveal>Web applications I’ve built, with the technologies, demos and source links where available.</p></div></header>{projects.map((project, index) => <ProjectRow project={project} index={index} key={project._id || project.title} />)}<div style={{ paddingBottom: 80 }}><Link className="button-line" href="/project">See all projects</Link></div></section>
    <section className="site-shell capabilities"><header className="section-head"><span className="eyebrow">03 / Capabilities</span><h2 className="display" data-reveal>One stack.<br />Fewer seams.</h2></header>{[["Interface engineering", "React, Next.js, responsive systems, accessible interaction, and deliberate motion."], ["Application backends", "Node.js, Express, REST APIs, authentication, validation, and content workflows."], ["Data & delivery", "MongoDB, Mongoose, Cloudinary, Git, Vercel, Render, and maintainable deployment."], ["Mobile development", "Flutter and Dart for cross-platform applications."]].map(([title, copy]) => <div className="cap-row" data-reveal key={title}><h3>{title}</h3><p>{copy}</p></div>)}</section>
    <section className="closing"><div className="site-shell"><span className="eyebrow">Available for thoughtful work</span><h2 className="display" data-reveal>Have something worth building?</h2><div className="closing-bottom"><p>Tell me what you’re trying to make—and why it matters.</p><Link className="button-line" href="/contact">Write to Saksham</Link></div></div></section>
  </>;
}

export { ProjectRow };
