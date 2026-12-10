"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Fades and lifts its content into place the first time it scrolls into view.
 * With reduced motion, the content simply appears. The starting values are the
 * same on server and client, so hydration always matches.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "figure";
}) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.9, delay, ease: [0.2, 0.7, 0.1, 1] }}
    >
      {children}
    </Component>
  );
}
