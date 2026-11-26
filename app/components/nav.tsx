'use client'

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "../components/ThemeToggle";

// "/#section" works from the home page AND from /projects/[slug].
const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <Link className="brand" href="/">
        Sourav
      </Link>

      <ul className="nav-links">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
        <li className="nav-dropdown">
          <details>
            <summary>HINA-ai</summary>
            <div className="nav-dropdown-menu">
              <Link href="/hina">Chat with HINA</Link>
              <Link href="/projects/hina-ai">HINA project</Link>
              <Link href="/projects">All projects</Link>
              <a href="https://github.com/souravdpal/HINA-prod" target="_blank" rel="noopener noreferrer">
                Source code
              </a>
            </div>
          </details>
        </li>
      </ul>

      <div className="nav-actions">
        <details className="nav-mobile-menu">
          <summary>Menu</summary>
          <div className="nav-dropdown-menu nav-mobile-dropdown">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>{link.label}</Link>
            ))}
            <Link href="/hina">Chat with HINA</Link>
            <Link href="/projects/hina-ai">HINA project</Link>
            <Link href="/projects">All projects</Link>
            <a href="https://github.com/souravdpal/HINA-prod" target="_blank" rel="noopener noreferrer">
              HINA source code
            </a>
          </div>
        </details>
        <ThemeToggle />
        <Link className="cta" href="/contact">
          Say hello
        </Link>
      </div>
    </nav>
  );
}