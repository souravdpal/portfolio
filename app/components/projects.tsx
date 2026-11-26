export interface Project {
  title: string;
  description: string;
  tags: string[];
  status: "Live" | "Prototype" | "In development" | "Experimental";
  /** Optional: link to the deployed/live version. Shown as a "Visit site" button. */
  siteUrl?: string;
  /** Optional: link to the source repo. Shown as a small icon-only chip. */
  repoUrl?: string;
  /**
   * Optional: name of the folder inside app/assets/ that holds this project's
   * images and videos. Case-sensitive. Comment it out to hide the gallery.
   */
  prof_pic?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Icart",
    description:
      "A database-backed e-commerce application for product discovery, cart experiences, and Next.js storefront development.",
    status: "Live",
    tags: ["Python", "PostgreSql", "Auth System", "Next-JS 16", "Tailwind"],
    repoUrl: "https://github.com/souravdpal/Icart",
    
    prof_pic: "ICart",
    siteUrl: "https://icart-opal.vercel.app/",
  },
  {
    title: "Aiova",
    description:
      "An experimental AI character and conversation experience for bringing social, AI-driven personas into a shared web space.",
    status: "Experimental",
    tags: ["AI integration", "WebSockets", "Python", "SQL", "MongoDB", "Firebase"],
    repoUrl: "https://github.com/souravdpal/space_verse",
    prof_pic: "Aiova",
    // siteUrl: "https://your-deployed-site.com",
  },
  {
    title: "Hina AI",
    description:
      "A desktop-oriented AI assistant that connects voice interaction, local tools, web research, and MCP integrations.",
    status: "Prototype",
    tags: ["Shell", "EJS", "Python", "SQL", "Linux", "Docker", "MCP", "RPC", "Selenium"],
    repoUrl: "https://github.com/souravdpal/HINA-prod",
    prof_pic: "Hina",
    // siteUrl: "https://your-deployed-site.com",
  },
  {
    title: "SelfHelo",
    description:
      "An AI companion concept for journaling and mood tracking, with a focus on thoughtful reflection rather than outcome claims.",
    status: "In development",
    tags: ["Python", "MongoDB", "Groq"],
    repoUrl: "https://github.com/souravdpal/improve",
    prof_pic: "SelfHelo",
    // siteUrl: "https://your-deployed-site.com",
  },
  
];

/** "Hina AI" -> "hina-ai" (used in /projects/hina-ai) */
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProjectSlug(project: Project): string {
  return slugify(project.title);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => getProjectSlug(p) === slug);
}

// Add `siteUrl` to any project above once it has a live deployment —
// ProjectCard will automatically show a "Visit site" button for it.