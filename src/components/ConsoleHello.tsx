"use client";

import { useEffect } from "react";
import { links } from "@/content/site";

// Easter egg (ADR 0018): a hello for the curious developer who opens DevTools.
let greeted = false;

export default function ConsoleHello() {
  useEffect(() => {
    if (greeted) return;
    greeted = true;
    console.log(
      "%c✈  Salam! You found the cockpit.",
      "font: 600 16px system-ui; color: #22a06b; padding: 4px 0;",
    );
    console.log(
      [
        "If you're reading this, you're my kind of person: curious about how things work.",
        "Tip: open all five countries in the About section. 🛂",
        "",
        `Code for this site → ${links.source}`,
        `Let's talk → ${links.email}`,
      ].join("\n"),
    );
  }, []);
  return null;
}
