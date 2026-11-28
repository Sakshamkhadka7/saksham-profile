"use client";

import { useRef, useState } from "react";

export default function CopyCode({ children }) {
  const code = useRef(null);
  const [label, setLabel] = useState("Copy code");
  return <div className="code-example">
    <button type="button" onClick={async () => {
      try { await navigator.clipboard.writeText(code.current.textContent); setLabel("Copied"); }
      catch { setLabel("Copy unavailable"); }
    }}>{label}</button>
    <pre ref={code}>{children}</pre>
  </div>;
}
