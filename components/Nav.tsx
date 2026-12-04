"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";

export function Logo() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="16" />
      <text x="16" y="21" textAnchor="middle" fontSize="14">SA</text>
    </svg>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(true);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setTop(y < 10);
      setHidden(y > 240 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("locked", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const menuLinks = [...navLinks, { href: "/#enquire", label: "Enquire" }];

  return (
    <header className={`nav${top ? " is-top" : ""}${hidden && !open ? " is-hidden" : ""}${open ? " is-open" : ""}`}>
      <div className="nav__bar">
        <a className="nav__logo" aria-label={`${site.name}: home`} href="/" onClick={close}>
          <Logo />
          <span>
            {site.name}
            <small>{site.role}</small>
          </span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((l, i) => (
            <a key={l.href} href={l.href}>
              <sup>{String(i + 1).padStart(2, "0")}</sup>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--sm btn--ink nav__cta" href="/#enquire">Enquire</a>
        <button className="nav__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span>{open ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <ol className="menu__list">
          {menuLinks.map((l, i) => (
            <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
              <a href={l.href} onClick={close}>
                <span className="menu__n">{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <div className="menu__foot">
          <a href={site.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
          <span>{site.role}</span>
        </div>
      </div>
    </header>
  );
}
