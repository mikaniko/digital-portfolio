import { About } from "@/components/site/About";
import { TechStack } from "@/components/site/TechStack";
import { Certifications } from "@/components/site/Certifications";
import { Contact } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Projects } from "@/components/site/Projects";
import { Skills } from "@/components/site/Skills";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Skills />
        <Projects />
        <Certifications/>
        <Contact />
      </main>
      <footer className="border-t border-primary/15 px-5 py-8 text-center text-sm text-foreground/60">
        © {new Date().getFullYear()}  Mary Bernadine Portem.
      </footer>
    </>
  );
}