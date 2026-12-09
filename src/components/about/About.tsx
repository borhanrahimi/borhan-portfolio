import Image from "next/image";
import {
  education,
  homes,
  intro,
  journeyIntro,
  languages,
  outsideWork,
  travels,
} from "@/content/about";

// First pass: shows all About content so it can be reviewed on screen.
// The journey list here becomes the interactive map (ADR 0004) and stays as
// the screen-reader and mobile fallback.
export default function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-24 md:px-12">
      {/* Intro */}
      <div className="flex flex-col gap-8 md:flex-row md:items-center">
        <Image
          src="/Profile.png"
          alt="Portrait of Borhan Rahimi"
          width={160}
          height={160}
          priority
          className="h-40 w-40 rounded-full object-cover"
        />
        <div>
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            {intro.greeting}
          </h1>
          <p className="theme-muted mt-3 text-xl md:text-2xl">{intro.tagline}</p>
        </div>
      </div>

      <div className="theme-muted mt-12 space-y-5 text-lg leading-relaxed md:text-xl">
        {intro.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>

      {/* Education + languages */}
      <dl className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="theme-card rounded-2xl border p-6">
          <dt className="theme-muted text-xs uppercase tracking-widest">Education</dt>
          <dd className="mt-2 font-semibold">{education.degree}</dd>
          <dd className="theme-muted">
            {education.school} · {education.graduated}
          </dd>
          <dd className="theme-muted">
            {education.honors} · GPA {education.gpa}
          </dd>
        </div>
        <div className="theme-card rounded-2xl border p-6">
          <dt className="theme-muted text-xs uppercase tracking-widest">Languages</dt>
          {languages.map((language) => (
            <dd key={language} className="mt-2 font-semibold">
              {language}
            </dd>
          ))}
        </div>
      </dl>

      {/* Journey (the map replaces this view later) */}
      <h2 className="mt-20 text-3xl font-semibold tracking-tight">The journey</h2>
      <p className="theme-muted mt-3 text-lg leading-relaxed">{journeyIntro}</p>

      <ol className="mt-8 space-y-4 border-l-2 pl-6 theme-border">
        {homes.map((stop) => (
          <li key={stop.id}>
            <p className="font-semibold">
              {stop.place}
              <span className="theme-muted font-normal"> · {stop.years}</span>
            </p>
            <p className="theme-muted">{stop.caption}</p>
          </li>
        ))}
      </ol>

      <h3 className="theme-muted mt-10 text-xs uppercase tracking-widest">Places I&apos;ve visited</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {travels.map((stop) => (
          <li key={stop.id} className="theme-chip rounded-full border px-3 py-1 text-sm">
            {stop.place}
          </li>
        ))}
      </ul>

      {/* Outside of work */}
      <h2 className="mt-20 text-3xl font-semibold tracking-tight">Outside of work</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {outsideWork.map((item) => (
          <li key={item.label} className="theme-card rounded-2xl border p-6">
            <p className="font-semibold">{item.label}</p>
            <p className="theme-muted mt-2">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
