"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { links, currentExam } from "@/data/site";

const nav = [
  ["Competitions", "/competitions"],
  ["Resources", "/resources"],
  ["Archives", "/archives"],
  ["Team", "/team"],
  ["Contact", "/contact"],
];

export default function SiteHeader() {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {path !== "/competitions" && (
        <Link className="banner" href="/competitions">
          <strong>{currentExam.name}</strong>
          <span className="banner-detail">50 MCQs, 50 minutes, $100 in prizes</span>
          <strong className="banner-cta">Register →</strong>
        </Link>
      )}
      <header className="site-header wrap-wide">
        <div className="nav-pill">
          <Link className="brand" href="/">
            <img src="/logo-mark.svg" alt="" width="34" height="34" />
            Mitosisphere
          </Link>
          <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
          <nav id="site-menu" className={open ? "nav-menu is-open" : "nav-menu"} aria-label="Main">
            {nav.map(([title, href]) => (
              <Link key={href} href={href} aria-current={href === path ? "page" : undefined}>
                {title}
              </Link>
            ))}
            <a className="nav-discord" href={links.discord} target="_blank" rel="noopener">Join Discord</a>
          </nav>
        </div>
      </header>
      {/* Without JavaScript the mobile menu stays open. */}
      <noscript>
        <style>{".nav-toggle{display:none!important}.nav-menu{display:flex!important}"}</style>
      </noscript>
    </>
  );
}
