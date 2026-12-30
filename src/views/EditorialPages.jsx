import Image from "next/image";
import Link from "next/link";

export function About({ initialData }) {
  const profile = initialData?.profile || {};
  return (
    <div className="site-shell editorial">
      <header className="editorial-split">
        <div>
          <p className="eyebrow">
            {profile.title || "Full-stack developer"} ·{" "}
            {profile.location || "Kathmandu, Nepal"}
          </p>
          <h1 className="display" data-hero-line>
            {profile.name || "Saksham Khadka"}
          </h1>
          <p className="editorial-lead">
            {profile.introduction ||
              "I’m a BCSIT student at Quest International College. I build web applications with React, Express, Node.js and MongoDB."}
          </p>
        </div>
        <Image
          src={profile.photo || "/assets/sakshamport2.png"}
          unoptimized={Boolean(profile.photo)}
          alt={profile.name || "Saksham Khadka"}
          width={560}
          height={640}
          sizes="(max-width: 720px) 90vw, 35vw"
          className="editorial-portrait"
          data-image-reveal
        />
      </header>
      <section className="editorial-split editorial-section">
        <h2 data-reveal>From pages to applications</h2>
        <p>
          {profile.biography ||
            "In my first semester I built static pages with HTML, CSS and JavaScript. Flutter and Dart introduced me to mobile interfaces and state management. With the MERN stack, I began building the API and data layer behind those interfaces. My current focus is backend architecture and deployment."}
        </p>
      </section>
      <section className="editorial-section">
        <h2>Education and development</h2>
        <p>Quest International College · BCSIT · 2024–2028</p>
        {(profile.experience ?? initialData?.timeline ?? []).map((item) => (
          <div className="editorial-row" key={item._id} data-reveal>
            <span className="muted">{item.period}</span>
            <div>
              <h3>{item.title}</h3>
              {item.institution && <p className="muted">{item.institution}</p>}
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </section>
      <nav className="editorial-links" aria-label="Explore the portfolio">
        <Link className="text-link" href="/project">
          View my work
        </Link>
        <a
          className="text-link"
          href={
            profile.resumeUrl ||
            initialData?.resume?.downloadUrl ||
            "/assets/Saksham_Khadka_Resume.pdf"
          }
          download
        >
          Download résumé
        </a>
        <Link className="text-link" href="/expertise">
          Explore my skills
        </Link>
        <Link className="text-link" href="/contact">
          Get in touch
        </Link>
      </nav>
    </div>
  );
}

const process = [
  [
    "Understand the problem",
    "Identify who will use it and what they need to accomplish.",
  ],
  ["Plan the architecture", "Map the data and API around the core workflow."],
  [
    "Design the experience",
    "Sketch the interface and account for small screens and error states.",
  ],
  [
    "Develop the solution",
    "Build one complete workflow through the interface, API and database.",
  ],
  [
    "Test and refine",
    "Check the expected path, invalid inputs and recovery from errors.",
  ],
  [
    "Deploy and maintain",
    "Verify the deployed workflow and keep configuration documented.",
  ],
];

export function Expertise({ categories, projects }) {
  return (
    <div className="site-shell editorial">
      <header className="editorial-split">
        <h1 className="display" data-hero-line>
          Skills
        </h1>
        <p className="editorial-lead" data-hero-aside>
          I work across the browser, API and database. My main stack is React,
          Node.js, Express and MongoDB, with Flutter and Dart for mobile
          development.
        </p>
      </header>
      <section className="editorial-section" aria-label="Technical skills">
        {categories?.length ? (
          categories.map((group) => (
            <details className="skill-disclosure" key={group.id} data-reveal>
              <summary>
                {group.label || group.name || group.category || group.id}
              </summary>
              <dl>
                {group.skills?.map((skill) => (
                  <div className="editorial-row" key={skill._id || skill.name}>
                    <dt>{skill.name}</dt>
                    <dd>{skill.desc}</dd>
                  </div>
                ))}
              </dl>
            </details>
          ))
        ) : (
          <p className="muted">
            {categories
              ? "No skills have been added yet."
              : "The skills catalog is temporarily unavailable."}
          </p>
        )}
      </section>
      <section className="editorial-split editorial-section">
        <h2>How I build</h2>
        <ol className="process-list">
          {process.map(([title, description]) => (
            <li key={title} data-reveal>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="editorial-section">
        <h2>Skills in practice</h2>
        {projects?.slice(0, 4).map((project) => (
          <div className="editorial-row" key={project._id}>
            <h3>{project.title}</h3>
            <p>{project.techStack?.join(" · ")}</p>
          </div>
        ))}
        <Link className="text-link" href="/project">
          Explore the work
        </Link>
      </section>
    </div>
  );
}
