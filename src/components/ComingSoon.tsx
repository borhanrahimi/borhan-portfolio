/** Placeholder for a section that hasn't been built yet. */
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
    { label: "Section", value: number },
    { label: "Title", value: title },
    { label: "Status", value: "In progress" },
  ];

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-ink">
      <div className="mx-auto flex min-h-[60svh] max-w-7xl flex-col justify-center px-6 py-24 md:px-12">
        <p className="font-mono text-[11px] tracking-[0.14em] uppercase">
          <span className="text-accent-ink">{number}</span>
          <span className="text-muted"> / {title}</span>
        </p>
        <h2 id={`${id}-title`} className="mt-6 font-serif text-6xl tracking-[-0.02em] md:text-8xl">
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-lg text-muted">{note}</p>

        <dl className="mt-10 grid max-w-3xl border-y border-line sm:grid-cols-3">
          {rows.map((row) => (
            <div key={row.label} className="border-line py-4 not-last:border-b sm:px-5 sm:not-last:border-r sm:not-last:border-b-0 sm:first:pl-0">
              <dt className="font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">{row.label}</dt>
              <dd className={`mt-1 font-mono text-base uppercase ${row.label === "Status" ? "text-accent-ink" : ""}`}>
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
