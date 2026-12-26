import type { Metadata } from "next";
import { HinaIntro } from "../components/HinaAssistant";

export const metadata: Metadata = {
  title: "Dione | Sourav",
  description: "Ask Dione about Sourav's skills, projects, and services.",
};

export default function HinaPage() {
  return <main className="route-main"><HinaIntro /></main>;
}
