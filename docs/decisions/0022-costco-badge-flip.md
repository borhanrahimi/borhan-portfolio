# ADR 0022: The Costco card flips to my employee badge

**Status:** Accepted · 2026-12-10
**Replaces:** the career-trace idea noted in [ADR 0021](0021-project-easter-eggs.md)

## Context

Borhan wanted one small Easter egg in Experience, but not a dialog full of work data (the
career trace was tried and removed). The Costco card covers the Costco IT internship
(summer 2026), but Borhan has worked in a Costco warehouse since 2021, which the card
doesn't say.

## Decision

- **The Costco logo tile is a switch.** Hovering it shows a small ↻; pressing it flips the
  whole card in 3D, like turning over a badge on a lanyard.
- **The back is Borhan's employee badge, laid out like the real one:** a white card (in
  both themes) with a lanyard slot, the Costco Wholesale logo, a red rule, an illustrated
  portrait of Borhan on the blue of the real badge photo (`public/badge-portrait.jpg`), "Borhan" and
  "Rahimi" in bold, and "Employee Since 2021". Below it: "Access granted ✓" and
  **Flip back**.
- **No card numbers or barcode.** Where the real badge prints its access-card numbers, this
  one says "Warehouse since 2021 · Costco IT 2026". The real badge reads 2022; Borhan has
  been an employee since 2021, so the site says 2021.
- **Print receipt.** A button on the badge side prints a Costco-style receipt that feeds
  down over the card: "Costco Wholesale · Sonterra #693 · San Antonio, TX", then Borhan's
  path through the warehouse as line items (Food court, "$1.50 hot dog era" · Deli ·
  Front end, cashier assistant · Cashier, now), Costco IT (intern, summer 2026) as an
  add-on, "Total: Departments: 4 · Since 2021", and "Thank you! Please come again."
  **Tear off** (or Escape) puts it away; focus moves to it when it prints. With reduced
  motion it appears without printing.
- Only Costco flips; H-E-B stays as it is (Borhan chose no Easter egg there).
- Both sides share one grid cell, so the card keeps its height and the section still fits
  one screen. The hidden side is `inert`, and keyboard focus moves to the side showing.
  With reduced motion the card switches sides without turning.

## Consequences

- The warehouse name and number are as Borhan said them (`TODO(borhan)` to confirm in
  `costcoBadge.receipt.warehouse`).
- The Costco card sits above the Skills block (`z-10`), so the receipt can hang over it.

- Code: `src/components/sections/CostcoBadge.tsx` (`BadgeCard`, `BadgeTrigger`), used from
  `Experience.tsx`; text in `costcoBadge` in `src/content/work.ts`.
