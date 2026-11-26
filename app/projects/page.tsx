import type { Metadata } from "next";
import { Work } from "../components/work";

export const metadata: Metadata = {
  title: "Projects | Sourav",
  description: "Explore Sourav Pal's web, e-commerce, and AI projects.",
};

export default function ProjectsPage() {
  return <main className="route-main"><Work /></main>;
}
