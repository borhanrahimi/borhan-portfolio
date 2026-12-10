"use client";

import { useState } from "react";

/** A small button that copies the email address and says so for a moment. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still visible and selectable.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase transition-colors hover:text-accent-ink"
    >
      <span aria-live="polite">{copied ? "Copied ✓" : "Copy address"}</span>
    </button>
  );
}
