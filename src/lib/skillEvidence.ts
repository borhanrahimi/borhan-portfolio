import { experience, projects } from "@/content/work";

/** A place on this page where a skill was used: a role or a shown project. */
export type SkillPlace = {
  name: string;
  kind: "role" | "project";
  /** The role's `id`, so the Skills block can point at its card. */
  id: string;
};

/** Other spellings of a skill in the role and project text. */
const ALIASES: Record<string, string[]> = {
  PostgreSQL: ["Postgres"],
  "Distributed traces": ["Distributed tracing"],
  Dashboards: ["dashboards"],
  Logs: ["logs"],
};

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Where each skill shows up in my roles and in the projects shown on the page
 * (ADR 0025): in a stack, or named in a highlight. Worked out from the content,
 * so it stays true when the content changes. Drafted projects (`later`) don't count.
 */
export function skillEvidence(): Record<string, SkillPlace[]> {
  const places = [
    ...experience.roles.map((role) => ({
      place: { name: role.company, kind: "role" as const, id: role.id },
      stack: role.stack,
      text: role.highlights.join(" "),
    })),
    ...projects.items.map((project) => ({
      place: { name: project.name, kind: "project" as const, id: project.id },
      stack: project.stack,
      text: project.highlights.join(" "),
    })),
  ];

  const evidence: Record<string, SkillPlace[]> = {};
  for (const group of experience.skills) {
    for (const skill of group.items) {
      const names = [skill, ...(ALIASES[skill] ?? [])];
      // Whole words only, and case-sensitive, so "C" or "Git" don't match inside other words.
      const pattern = new RegExp(
        `(^|[^\\w.])(${names.map(escape).join("|")})(?![\\w])`,
      );
      evidence[skill] = places
        .filter(
          ({ stack, text }) =>
            stack.some((item) => names.includes(item.replace(/ \d+$/, ""))) ||
            pattern.test(text.replace(/\*\*/g, "")),
        )
        .map(({ place }) => place);
    }
  }
  return evidence;
}
