import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import SeoVisibility from "@/components/SeoVisibility";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import Skills from "@/components/Skills";
import Certificates from "@/components/Certificates";
import About from "@/components/About";
import Contact from "@/components/Contact";

function SectionRule() {
  return (
    <div className="mx-auto max-w-4xl px-6 sm:px-12" aria-hidden="true">
      <div className="h-px w-full bg-gray-200" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <SectionRule />
      <Projects />
      <SectionRule />
      <SeoVisibility />
      <SectionRule />
      <Experience />
      <SectionRule />
      <TechStack />
      <SectionRule />
      <Skills />
      <SectionRule />
      <Certificates />
      <SectionRule />
      <About />
      <SectionRule />
      <Contact />
    </>
  );
}
