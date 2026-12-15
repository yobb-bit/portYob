import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import SeoVisibility from "@/components/SeoVisibility";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import Skills from "@/components/Skills";
import Certificates from "@/components/Certificates";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <SeoVisibility />
      <Experience />
      <TechStack />
      <Skills />
      <Certificates />
      <About />
      <Contact />
    </>
  );
}
