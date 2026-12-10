import { availability } from "@/content/site";

/** "Open to full-time roles" with a pulsing green dot: the same badge on every page. */
export default function Availability({
  className = "",
}: {
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 border border-line px-2.5 py-1 text-[13px] font-medium tracking-tight ${className}`}
    >
      <span aria-hidden="true" className="relative flex h-2 w-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
        <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      {availability}
    </span>
  );
}
