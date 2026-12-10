import About from "@/components/about/About";
import EmptyScreen from "@/components/sections/EmptyScreen";
import Experience from "@/components/sections/Experience";

// Projects and Contact are blank screens for now; they are built one at a time
// after Experience. Their drafts stay in src/components/sections/ for later.
export default function Home() {
  return (
    <>
      <About />
      <Experience />
      <EmptyScreen id="projects" label="Projects" />
      <EmptyScreen id="contact" label="Contact" />
    </>
  );
}
