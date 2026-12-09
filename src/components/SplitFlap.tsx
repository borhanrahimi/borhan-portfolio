"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const FRAME_MS = 45;
/** Frames before the first letter settles, and between letters settling. */
const LEAD_FRAMES = 6;
const STAGGER_FRAMES = 1.5;

/**
 * Text that flips through letters before settling, like an airport
 * departures board. Screen readers get the plain text once; the letter-by-letter
 * version is hidden from them. The server renders the settled text, so there is
 * no flash of scrambled letters before JavaScript loads.
 */
export default function SplitFlap({ text }: { text: string }) {
  const reduceMotion = useReducedMotion();
  const [frame, setFrame] = useState<number | null>(null);
  const lastFrame = Math.ceil(LEAD_FRAMES + text.length * STAGGER_FRAMES);

  useEffect(() => {
    if (reduceMotion) return;
    let current = 0;
    const id = setInterval(() => {
      current += 1;
      setFrame(current > lastFrame ? null : current);
      if (current > lastFrame) clearInterval(id);
    }, FRAME_MS);
    return () => clearInterval(id);
  }, [reduceMotion, lastFrame]);

  // Split into words so lines only wrap between words, never inside one.
  const parts = text.split(" ");
  const words = parts.map((word, w) => ({
    word,
    // Index of this word's first letter within the whole text.
    start: parts.slice(0, w).reduce((sum, previous) => sum + previous.length + 1, 0),
  }));

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map(({ word, start }, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((char, c) => {
                const i = start + c;
                const settled =
                  frame === null || frame >= LEAD_FRAMES + i * STAGGER_FRAMES || !/[a-z]/i.test(char);
                const glyph = GLYPHS[(char.charCodeAt(0) * 7 + (frame ?? 0) * 5 + i * 3) % GLYPHS.length];
                return (
                  <span key={c} className="relative inline-block">
                    <span className={settled ? undefined : "text-transparent"}>{char}</span>
                    {!settled && <span className="absolute inset-0 text-center text-persian-blue">{glyph}</span>}
                  </span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
