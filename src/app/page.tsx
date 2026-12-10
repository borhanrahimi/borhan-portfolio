import About from "@/components/about/About";
import ConsoleHello from "@/components/ConsoleHello";
import FlightPath from "@/components/FlightPath";
import HashScroll from "@/components/home/HashScroll";
import Hero from "@/components/home/Hero";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";

export default function Home() {
  return (
    <>
      <ConsoleHello />
      <HashScroll />
      <FlightPath />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}
