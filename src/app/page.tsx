import About from "@/components/about/About";
import ComingSoon from "@/components/ComingSoon";

export default function Home() {
  return (
    <>
      <About />
      <ComingSoon
        id="experience"
        number="02"
        title="Experience"
        note="Costco IT, H-E-B Digital, and what I built there. This section is on its way."
      />
      <ComingSoon
        id="projects"
        number="03"
        title="Projects"
        note="Web apps, automation, and the problems they solve. This section is on its way."
      />
      <ComingSoon id="contact" number="04" title="Contact" note="The best ways to reach me. This section is on its way." />
    </>
  );
}
