import About from "@/components/about/About";
import EmptyScreen from "@/components/sections/EmptyScreen";

// Experience, Projects and Contact are blank screens for now: About is finished first.
// Their drafts stay in src/components/sections/ (and src/content/work.ts) for later.
export default function Home() {
  return (
    <>
      <About />
      <EmptyScreen id="experience" label="Experience" />
      <EmptyScreen id="projects" label="Projects" />
      <EmptyScreen id="contact" label="Contact" />
    </>
  );
}
