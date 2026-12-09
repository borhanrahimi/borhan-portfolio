import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import type { GalleryPhoto } from "@/content/about";

const SHAPE = {
  wide: "md:col-span-4 aspect-[3/2]",
  tall: "md:col-span-2 md:row-span-2 aspect-[3/4] md:aspect-auto",
  square: "md:col-span-2 aspect-square",
} as const;

/**
 * An asymmetric photo grid. Renders nothing until photos are added in
 * src/content/about.ts, so there are never empty frames on the page.
 */
export default function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  if (photos.length === 0) return null;

  return (
    <ul className="grid gap-4 md:grid-cols-6 md:gap-6">
      {photos.map((photo, i) => (
        <Reveal as="li" key={photo.src} delay={(i % 3) * 0.08} className={SHAPE[photo.shape]}>
          <figure className="group flex h-full flex-col">
            <div className="relative min-h-0 flex-1 overflow-hidden bg-paper">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-editorial group-hover:scale-[1.025] motion-reduce:transition-none"
              />
            </div>
            {photo.caption && (
              <figcaption className="mt-2 font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">
                {photo.caption}
              </figcaption>
            )}
          </figure>
        </Reveal>
      ))}
    </ul>
  );
}
