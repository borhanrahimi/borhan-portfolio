/** Placeholder for a section that hasn't been built yet, styled as a departures-board row. */
export default function ComingSoon({
  id,
  number,
  title,
  note,
}: {
  id: string;
  number: string;
  title: string;
  note: string;
}) {
  const rows = [
    { label: "Gate", value: number },
    { label: "Destination", value: title },
    { label: "Status", value: "Boarding soon" },
  ];

  return (
    <section id={id} className="border-t border-ink">
      <div className="mx-auto flex min-h-[70svh] max-w-7xl flex-col justify-center px-6 py-20 md:px-12">
        <p className="font-mono text-[11px] tracking-wider uppercase">
          <span className="text-persian-blue">{number}</span> — {title}
        </p>
        <h2 className="mt-4 text-6xl font-bold tracking-tight md:text-8xl">{title}</h2>
        <p className="mt-4 max-w-xl text-lg text-muted">{note}</p>

        <dl className="mt-10 grid max-w-3xl bg-night text-white sm:grid-cols-3">
          {rows.map((row) => (
            <div
              key={row.label}
              className="border-night-line px-5 py-4 not-last:border-b sm:not-last:border-r sm:not-last:border-b-0"
            >
              <dt className="font-mono text-[10px] tracking-wider text-night-muted uppercase">{row.label}</dt>
              <dd
                className={`mt-1 font-mono text-lg font-bold uppercase ${row.label === "Status" ? "text-orange" : ""}`}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
