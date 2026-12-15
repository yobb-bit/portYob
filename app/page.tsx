import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import SeoVisibility from "@/components/SeoVisibility";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import Skills from "@/components/Skills";
import Certificates from "@/components/Certificates";
import About from "@/components/About";
import Contact from "@/components/Contact";

function RailDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative h-px w-full bg-gray-200/70 select-none"
    >
      <span className="hidden xl:block absolute -left-[4.5px] -top-[10px] font-mono text-[11px] leading-none text-gray-300">
        +
      </span>
      <span className="hidden xl:block absolute -right-[4.5px] -top-[10px] font-mono text-[11px] leading-none text-gray-300">
        +
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <RailDivider />
      <Projects />
      <RailDivider />
      <SeoVisibility />
      <RailDivider />
      <Experience />
      <RailDivider />
      <TechStack />
      <RailDivider />
      <Skills />
      <RailDivider />
      <Certificates />
      <RailDivider />
      <About />
      <RailDivider />
      <Contact />
    </>
  );
}
