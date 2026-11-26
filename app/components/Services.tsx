import React from "react";
import { ArrowUpRight, Bot, Database, Globe2 } from "lucide-react";

const SERVICES = [
  {
    icon: <Globe2 size={20} />,
    title: "Full-stack web development",
    copy: "Next.js and React applications, business interfaces, e-commerce features, dashboards, and API integrations.",
  },
  {
    icon: <Database size={20} />,
    title: "Backend and data",
    copy: "Node.js APIs, authentication, PostgreSQL and MongoDB data layers, debugging, and feature implementation.",
  },
  {
    icon: <Bot size={20} />,
    title: "AI integrations and automation",
    copy: "LLM integrations, tool-connected AI workflows, Python automation, and MCP integrations where appropriate.",
  },
];

export function Services() {
  return (
    <section id="services" data-hina-section="services" className="services">
      <div className="section-head">
        <h2>What I can build</h2>
        <p>End-to-end implementation for web products and practical AI workflows.</p>
      </div>
      <div className="services-grid">
        {SERVICES.map((service) => (
          <article className="glass service-card" key={service.title}>
            <span className="service-icon">{service.icon}</span>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
          </article>
        ))}
      </div>
      <a className="btn-ghost view-all" href="/contact">
        Discuss a project
        <ArrowUpRight size={16} className="btn-icon" />
      </a>
    </section>
  );
}
