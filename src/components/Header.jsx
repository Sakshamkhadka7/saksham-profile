"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/", "Home"], ["/about", "About"], ["/project", "Work"],
  ["/expertise", "Skill"], ["/notes", "Blogs"], ["/contact", "Contact"],
];

export default function Header() {
  const path = usePathname();
  const [openPath, setOpenPath] = useState(null);
  const toggle = useRef(null);
  const open = openPath === path;
  const close = () => setOpenPath(null);

  function renderLinks() {
    return links.map(([href, label]) => {
      const active = href === path || path.startsWith(href + "/");
      return <Link key={href} href={href} onClick={close}
        aria-current={active ? "page" : undefined}
        className={`nav-link${active ? " active" : ""}`}>{label}</Link>;
    });
  }

  return <header className="site-header" onKeyDown={event => {
    if (open && event.key === "Escape") {
      close();
      toggle.current?.focus();
    }
  }}>
    <div className="site-shell header-inner">
      <Link href="/" className="brand" onClick={close}>SAKSHAM KHADKA</Link>
      <div className="nav-shell">
        <nav className="desktop-nav" aria-label="Primary">{renderLinks()}</nav>
      </div>
      <span className="header-meta">Kathmandu · NP</span>
      <button type="button" ref={toggle} className="menu-toggle" aria-expanded={open}
        aria-controls="mobile-menu" aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpenPath(open ? null : path)}>
        <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
      </button>
    </div>
    <nav id="mobile-menu" className={`mobile-panel${open ? " open" : ""}`} aria-label="Mobile">
      {renderLinks()}
    </nav>
  </header>;
}
