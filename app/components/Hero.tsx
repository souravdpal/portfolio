import React from "react";
import { ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="glass hero-card">
        <p className="eyebrow">Full-stack developer · AI integrations · Workflow automation</p>
        <h1>
          I build full-stack web applications and <em>AI-powered systems.</em>
        </h1>
        <p className="hero-copy">
          I turn ideas into working software — from Next.js applications and
          e-commerce platforms to AI agents and workflow automation.
        </p>
        <p className="hero-stack">
          Next.js · React · TypeScript · Node.js · Python · PostgreSQL · AI / MCP
        </p>
        <div className="hero-buttons">
          <a className="btn-primary" href="/work">
            View my work
            <ArrowUpRight size={16} className="btn-icon" />
          </a>
          <a className="btn-ghost" href="/contact">
            Discuss a project
          </a>
        </div>
      </div>
    </section>
  );
}