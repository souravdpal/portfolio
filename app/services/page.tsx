import type { Metadata } from "next";
import { Services } from "../components/Services";

export const metadata: Metadata = {
  title: "Services | Sourav",
  description: "Full-stack web development, backend engineering, and AI integrations.",
};

export default function ServicesPage() {
  return <main className="route-main"><Services /></main>;
}
