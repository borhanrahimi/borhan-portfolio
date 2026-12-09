import About from "@/components/about/About";

export default function Home() {
  return (
    <main id="content" className="bg-bg text-ink">
      <About />

      {/* Placeholder for the next section (Experience or Projects). */}
      <section id="next" className="flex border-t border-ink bg-paper min-h-svh items-center justify-center px-6">
        <p className="text-lg text-muted">Next section coming soon.</p>
      </section>
    </main>
  );
}
