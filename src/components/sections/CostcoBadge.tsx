"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ResumeIcon } from "@/components/ui/icons";
import { costcoBadge } from "@/content/work";

/**
 * Easter egg (ADR 0022): the Costco card flips over to my employee badge.
 * The logo tile on the front is the switch; "Flip back" on the badge returns.
 */
const FlipContext = createContext<{ flipped: boolean; flip: () => void }>({
  flipped: false,
  flip: () => {},
});

export function BadgeCard({
  front,
  faceClassName,
}: {
  front: ReactNode;
  /** The card's own border and padding, given to both faces. */
  faceClassName: string;
}) {
  const reduceMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [touched, setTouched] = useState(false);
  const frontFace = useRef<HTMLDivElement>(null);
  const backFace = useRef<HTMLDivElement>(null);

  // Keyboard focus follows the card to whichever side is showing.
  useEffect(() => {
    if (!touched) return;
    const face = flipped ? backFace.current : frontFace.current;
    face?.querySelector<HTMLElement>("[data-flip]")?.focus();
  }, [flipped, touched]);

  const flip = () => {
    setTouched(true);
    setFlipped((value) => !value);
  };

  return (
    <FlipContext.Provider value={{ flipped, flip }}>
      <div className="flex-1 [perspective:1600px]">
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 120, damping: 18 }
          }
          className="grid h-full [transform-style:preserve-3d]"
        >
          <div
            ref={frontFace}
            inert={flipped}
            className={`col-start-1 row-start-1 flex flex-col bg-bg [backface-visibility:hidden] ${faceClassName}`}
          >
            {front}
          </div>
          <div
            ref={backFace}
            inert={!flipped}
            className={`col-start-1 row-start-1 flex [transform:rotateY(180deg)] flex-col bg-bg [backface-visibility:hidden] ${faceClassName}`}
          >
            <Badge onBack={flip} />
          </div>
        </motion.div>
      </div>
    </FlipContext.Provider>
  );
}

/** The logo tile, turned into the switch that flips the card. */
export function BadgeTrigger({ children }: { children: ReactNode }) {
  const { flipped, flip } = useContext(FlipContext);
  return (
    <button
      type="button"
      data-flip
      onClick={flip}
      aria-pressed={flipped}
      aria-label={costcoBadge.hint}
      title={costcoBadge.hint}
      className="group relative shrink-0"
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full border border-line bg-bg text-[11px] text-muted opacity-0 transition-all duration-300 group-hover:rotate-180 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        ↻
      </span>
    </button>
  );
}

/**
 * The back: my badge, laid out like the real one (logo, red rule, photo, name,
 * "Employee Since"). No card numbers or barcode: the bottom line tells the story.
 * The card is white in both themes, like the logo tiles.
 */
function Badge({ onBack }: { onBack: () => void }) {
  const [printing, setPrinting] = useState(false);
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center gap-[min(1rem,1.8vh)]">
      <AnimatePresence>
        {printing && <Receipt onClose={() => setPrinting(false)} />}
      </AnimatePresence>
      <div className="relative aspect-[1.586] w-full max-w-[22rem] sm:h-[min(13.5rem,28vh)] sm:w-auto sm:max-w-full rounded-[10px] border border-black/15 bg-white px-[4%] pt-[6.5%] pb-[3%] text-black shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)]">
        {/* The lanyard slot */}
        <span
          aria-hidden="true"
          className="absolute top-[3.5%] left-1/2 h-[5%] w-[13%] -translate-x-1/2 rounded-full border border-black/25 bg-neutral-200"
        />
        <div className="flex h-full flex-col">
          <Image
            src="/logos/costco.svg"
            alt="Costco Wholesale"
            width={201}
            height={72}
            unoptimized
            className="mx-auto h-[22%] w-auto"
          />
          <span aria-hidden="true" className="mt-[2.5%] h-[3px] bg-[#e31837]" />
          <div className="mt-[2.5%] flex min-h-0 flex-1 gap-[4%]">
            <div className="relative aspect-square h-full shrink-0 overflow-hidden bg-[#4f7fc1]">
              <Image
                src={costcoBadge.photo.src}
                alt={costcoBadge.photo.alt}
                fill
                sizes="7rem"
                className="object-cover"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="mt-[2%] text-center leading-none">
                <span className="block text-[clamp(1.25rem,min(2.4vw,4.4vh),2rem)] font-bold tracking-tight">
                  {costcoBadge.first}
                </span>
                <span className="mt-1 block text-[clamp(0.95rem,min(1.6vw,3vh),1.35rem)] font-bold">
                  {costcoBadge.last}
                </span>
              </p>
              <p className="mt-auto flex items-end justify-end gap-1.5 leading-none">
                <span className="text-right text-[9px] leading-tight">
                  Employee
                  <br />
                  Since
                </span>
                <span className="text-[clamp(1.1rem,min(2vw,3.6vh),1.6rem)] leading-[0.85]">
                  {costcoBadge.since}
                </span>
              </p>
            </div>
          </div>
          <p className="mt-[2.5%] truncate text-center font-mono text-[9px] tracking-[0.08em] text-black/70">
            {costcoBadge.story}
          </p>
        </div>
      </div>

      <div className="flex w-full flex-wrap items-center gap-2">
        <span className="mr-2 flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.12em] text-emerald-600 uppercase dark:text-emerald-400">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-emerald-500"
          />
          {costcoBadge.access} ✓
        </span>
        <button
          type="button"
          onClick={() => setPrinting(true)}
          aria-expanded={printing}
          className="ml-auto inline-flex items-center gap-1.5 border border-line px-3 py-1.5 text-sm font-medium tracking-tight transition-colors hover:border-ink"
        >
          <ResumeIcon className="h-4 w-4" />
          {costcoBadge.receipt.button}
        </button>
        <button
          type="button"
          data-flip
          onClick={() => {
            setPrinting(false);
            onBack();
          }}
          className="inline-flex items-center gap-1.5 border border-line px-3 py-1.5 text-sm font-medium tracking-tight transition-colors hover:border-ink"
        >
          <span aria-hidden="true">↻</span>
          {costcoBadge.back}
        </button>
      </div>
    </div>
  );
}

/**
 * The receipt: my path through the warehouse, printed like a Costco receipt.
 * It feeds out over the card; "Tear off" (or Escape) puts it away.
 */
function Receipt({ onClose }: { onClose: () => void }) {
  const { receipt } = costcoBadge;
  const reduceMotion = useReducedMotion();
  const tear = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    tear.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const row = "flex justify-between gap-4";
  return (
    <motion.div
      role="region"
      aria-label="Receipt"
      initial={reduceMotion ? false : { clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={
        reduceMotion
          ? undefined
          : { opacity: 0, y: 12, transition: { duration: 0.25 } }
      }
      transition={{ duration: reduceMotion ? 0 : 1.1, ease: "linear" }}
      className="absolute top-0 left-1/2 z-20 w-[min(19rem,100%)] -translate-x-1/2 bg-[#fbfaf6] px-5 pt-5 pb-7 font-mono text-[11px] leading-[1.55] text-black uppercase shadow-[0_20px_40px_-15px_rgb(0_0_0/0.5)] [mask-image:linear-gradient(black,black),conic-gradient(from_-45deg_at_bottom,transparent_90deg,black_0)] [mask-position:0_0,bottom] [mask-repeat:no-repeat,repeat-x] [mask-size:100%_calc(100%-6px),12px_6px]"
    >
      <p className="text-center text-[13px] font-bold tracking-[0.08em]">
        {receipt.store}
      </p>
      <p className="text-center">{receipt.warehouse}</p>
      <p className="mt-1 text-center text-black/60">{receipt.member}</p>

      <p aria-hidden="true" className="my-2 overflow-hidden whitespace-nowrap">
        {"-".repeat(60)}
      </p>
      <ol>
        {receipt.lines.map((line, i) => (
          <li key={line.item} className={row}>
            <span>
              {String(i + 1).padStart(2, "0")} {line.item}
            </span>
            <span className="text-right">{line.note || "✓"}</span>
          </li>
        ))}
      </ol>
      <p className="mt-1.5 text-black/60">Add-on</p>
      <p className={row}>
        <span>+ {receipt.addOn.item}</span>
        <span className="text-right">{receipt.addOn.note}</span>
      </p>
      <p aria-hidden="true" className="my-2 overflow-hidden whitespace-nowrap">
        {"=".repeat(60)}
      </p>
      <p className={`${row} font-bold`}>
        <span>Total</span>
        <span>{receipt.total}</span>
      </p>
      <p className="mt-3 text-center">{receipt.thanks}</p>
      <button
        ref={tear}
        type="button"
        onClick={onClose}
        className="mx-auto mt-3 block border border-dashed border-black/40 px-2.5 py-1 text-[10px] tracking-[0.12em] transition-colors hover:border-black"
      >
        ✂ {receipt.close}
      </button>
    </motion.div>
  );
}
