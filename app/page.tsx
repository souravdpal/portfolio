import { Hero } from "./components/Hero";
import { HinaIntro } from "./components/HinaAssistant";
import { Work } from "./components/work";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Contact } from "./components/contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <HinaIntro />
      <Work />
      <Services />
      <About />
      <Contact />
    </main>
  );
}