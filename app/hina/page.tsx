import type { Metadata } from "next";
import { HinaIntro } from "../components/HinaAssistant";

export const metadata: Metadata = {
  title: "HINA-ai | Sourav",
  description: "Ask HINA about Sourav's skills, projects, and services.",
};

export default function HinaPage() {
  return <main className="route-main"><HinaIntro /></main>;
}
