import type { Metadata } from "next";
import { Contact } from "../components/contact";

export const metadata: Metadata = {
  title: "Contact | Sourav",
  description: "Discuss a web development or AI integration project with Sourav.",
};

export default function ContactPage() {
  return <main className="route-main"><Contact /></main>;
}
