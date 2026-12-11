import { expect, test } from "@playwright/test";
import { experience } from "@/content/work";
import { skillEvidence } from "@/lib/skillEvidence";

// Unit tests for the Skills block's matching (ADR 0025). No browser needed;
// they run once, in the desktop project.
test.describe("skillEvidence", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Unit tests run once.");
  });

  const evidence = skillEvidence();
  const names = (skill: string) =>
    (evidence[skill] ?? []).map((place) => place.name);

  test("every listed skill gets an entry", () => {
    const skills = experience.skills.flatMap((group) => group.items);
    expect(Object.keys(evidence).sort()).toEqual([...skills].sort());
  });

  test("finds a skill in role and project stacks", () => {
    expect(names("TypeScript")).toEqual(
      expect.arrayContaining(["H-E-B Digital", "Linkwell"]),
    );
  });

  test("short names match whole words only", () => {
    // "C" must not match inside words, and "Git" not inside "GitHub".
    expect(names("C")).toEqual([]);
    expect(names("Git")).toEqual([]);
  });

  test("places point at real roles or projects", () => {
    for (const places of Object.values(evidence)) {
      for (const place of places) {
        expect(["role", "project"]).toContain(place.kind);
        expect(place.id).not.toBe("");
      }
    }
  });
});
