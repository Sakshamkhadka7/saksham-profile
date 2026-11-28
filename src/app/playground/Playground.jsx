"use client";

import { useState } from "react";

const endpoints = {
  Projects: "/api/proxy/projects",
  Skills: "/api/proxy/skills",
  Blogs: "/api/proxy/blogs?limit=5",
  About: "/api/proxy/about",
};

export default function Playground() {
  const [selection, setSelection] = useState("Projects");
  const [result, setResult] = useState(null);
  const [pending, setPending] = useState(false);
  const path = endpoints[selection];

  async function run(event) {
    event.preventDefault();
    setPending(true);
    setResult(null);
    const started = performance.now();
    try {
      const response = await fetch(path, { credentials: "omit", signal: AbortSignal.timeout(15000) });
      const body = await response.text();
      const elapsed = Math.round(performance.now() - started);
      let formatted = body;
      try { formatted = JSON.stringify(JSON.parse(body), null, 2); } catch { /* Preserve non-JSON error responses. */ }
      setResult({ status: `HTTP ${response.status} · ${elapsed} ms`, body: formatted });
    } catch {
      setResult({ status: "The API could not be reached. Try again shortly." });
    } finally {
      setPending(false);
    }
  }

  return <section className="editorial-section">
    <form className="editorial-form" onSubmit={run}>
      <label>Endpoint<select value={selection} disabled={pending} onChange={event => { setSelection(event.target.value); setResult(null); }}>
        {Object.keys(endpoints).map(name => <option key={name}>{name}</option>)}
      </select></label>
      <p><code>curl &quot;https://saksham-profile.vercel.app{path}&quot;</code></p>
      <button className="button-solid" disabled={pending}>{pending ? "Sending…" : "Send GET request"}</button>
    </form>
    <p role="status">{result?.status}</p>
    {result?.body && <div className="code-example"><pre>{result.body}</pre></div>}
  </section>;
}
