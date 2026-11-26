import type { Metadata } from "next";
import { About } from "../components/About";

export const metadata: Metadata = {
  title: "About | Sourav",
  description: "Learn about Sourav Pal and his approach to building software.",
};

export default function AboutPage() {
  return <main className="route-main"><About /></main>;
}
