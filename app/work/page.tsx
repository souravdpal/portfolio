import type { Metadata } from "next";
import { Work } from "../components/work";

export const metadata: Metadata = {
  title: "Work | Sourav",
  description: "Projects and software built by Sourav Pal.",
};

export default function WorkPage() {
  return <main className="route-main"><Work /></main>;
}
