/**
 * A blank screen holding a section's place (and its #anchor for the navigation)
 * until its content is built. About comes first; see docs/ROADMAP.md.
 */
export default function EmptyScreen({ id, label }: { id: string; label: string }) {
  return <section id={id} aria-label={label} className="screen border-t border-ink" />;
}
