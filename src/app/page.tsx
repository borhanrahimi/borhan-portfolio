import About from "@/components/about/About";
import ConsoleHello from "@/components/ConsoleHello";
import FlightPath from "@/components/FlightPath";
import EmptyScreen from "@/components/sections/EmptyScreen";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";

// Contact is a blank screen for now; its draft stays in src/components/sections/.
export default function Home() {
  return (
    <>
      <ConsoleHello />
      <FlightPath />
      <About />
      <Experience />
      <Projects />
      <EmptyScreen id="contact" label="Contact" />
    </>
  );
}
