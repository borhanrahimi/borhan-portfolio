/** The small numbered label above a section title, for example "1.2 / The journey". */
export default function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] tracking-[0.14em] uppercase">
      <span className="text-accent-ink">{index}</span>
      <span className="text-muted"> / {children}</span>
    </p>
  );
}
