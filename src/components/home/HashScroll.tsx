"use client";

import { useEffect } from "react";

/**
 * Arriving on Home from another page with a section in the address (for example
 * /#projects from About), the browser's own jump can stop short while the page
 * settles. Once Home has mounted, this lands on the section exactly.
 */
export default function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }, 60);
    return () => clearTimeout(timer);
  }, []);
  return null;
}
