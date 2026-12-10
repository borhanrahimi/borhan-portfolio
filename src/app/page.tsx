import About from "@/components/about/About";
import EmptyScreen from "@/components/sections/EmptyScreen";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";

// Contact is a blank screen for now; its draft stays in src/components/sections/.
export default function Home() {
  return (
    <>
      <About />
      <Experience />
      <Projects />
      <EmptyScreen id="contact" label="Contact" />
    </>
  );
}
