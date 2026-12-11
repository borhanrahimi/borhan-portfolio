"use client";

import { useState } from "react";
import {
  CodeIcon,
  DatabaseIcon,
  LayersIcon,
  PulseIcon,
} from "@/components/ui/icons";
import type { SkillPlace } from "@/lib/skillEvidence";

/** The icon for each skill area (see `icon` in src/content/work.ts). */
const SKILL_ICONS = {
  observability: PulseIcon,
  languages: CodeIcon,
  stack: LayersIcon,
  data: DatabaseIcon,
};

type Group = {
  label: string;
  icon: keyof typeof SKILL_ICONS;
  items: string[];
};

const pad = (n: number) => String(n).padStart(2, "0");
const list = (places: SkillPlace[]) => places.map((p) => p.name).join(" · ");

/**
 * My skills by area, under the role cards (ADR 0025). Pointing at a skill shows
 * where I used it: the line under the title names the roles and projects, and
 * the matching role cards above are outlined while the others fade. Screen
 * readers get the same places as text inside each skill.
 */
export default function Skills({
  groups,
  evidence,
  hint,
}: {
  groups: Group[];
  evidence: Record<string, SkillPlace[]>;
  hint: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  const places = active ? (evidence[active] ?? []) : [];

  // Outline the role cards that used the skill and fade the rest (styles in globals.css).
  const point = (skill: string | null) => {
    setActive(skill);
    const used = new Set(
      (skill ? (evidence[skill] ?? []) : [])
        .filter((p) => p.kind === "role")
        .map((p) => p.id),
    );
    for (const card of document.querySelectorAll<HTMLElement>("[data-role]")) {
      card.dataset.skill = !skill
        ? ""
        : used.has(card.dataset.role ?? "")
          ? "hit"
          : "miss";
    }
  };

  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div
      role="group"
      aria-labelledby="skills-title"
      className="mt-[min(1.25rem,2vh)] border-t border-ink pt-2.5"
      onPointerLeave={() => point(null)}
    >
      {/* Title row: the name, then a line that names where the pointed skill was used. */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <div className="flex min-w-0 items-baseline gap-x-4">
          <h3
            id="skills-title"
            className="text-xl font-semibold tracking-[-0.03em]"
          >
            Skills
          </h3>
          <span
            aria-hidden="true"
            className="truncate text-[13px] text-muted max-sm:hidden"
          >
            {active ? (
              <>
                <span className="font-medium text-accent">{active}</span>
                {places.length ? ` → ${list(places)}` : " · on my résumé"}
              </>
            ) : (
              hint
            )}
          </span>
        </div>
        <span className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
          {total} skills · {groups.length} areas
        </span>
      </div>

      <dl className="mt-2 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => {
          const Icon = SKILL_ICONS[group.icon];
          return (
            <div key={group.label} className="border-t border-line pt-2">
              <dt className="flex items-center gap-2 text-[13px] font-medium tracking-tight">
                <Icon className="h-4 w-4 shrink-0 text-accent" />
                {group.label}
                <span className="ml-auto font-mono text-[10.5px] tracking-[0.12em] text-muted">
                  {pad(group.items.length)}
                </span>
              </dt>
              <dd className="mt-1.5">
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => {
                    const used = evidence[item] ?? [];
                    const on = active === item;
                    return (
                      <li
                        key={item}
                        onPointerEnter={() => point(item)}
                        className={`cursor-default border px-2 py-px text-[13px] leading-5 transition-colors duration-200 ${
                          on
                            ? "border-accent bg-accent-soft text-accent"
                            : "border-line bg-paper"
                        }`}
                      >
                        {item}
                        {used.length > 0 && (
                          <span className="sr-only">
                            {" "}
                            (used at {list(used)})
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
