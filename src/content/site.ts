// Links used across the site (navigation, About, Contact, and the footer).

export const links = {
  resume: "/Borhan_Rahimi_RESUME.pdf",
  github: "https://github.com/borhanrahimi",
  // From the GitHub profile README.
  linkedin: "https://www.linkedin.com/in/borhanrahimi",
  // The same address as on the résumé.
  email: "rahimi.borhan2000@gmail.com",
  /** This site's own code. */
  source: "https://github.com/borhanrahimi/borhan-portfolio",
};

/** The ways to reach me, in order, as shown in the hero, Contact, and the footer. Empty links are left out. */
export const contactLinks = [
  {
    label: "Email",
    href: links.email ? `mailto:${links.email}` : "",
    external: false,
  },
  { label: "LinkedIn", href: links.linkedin, external: true },
  { label: "GitHub", href: links.github, external: true },
  { label: "Résumé", href: links.resume, external: true },
].filter((link) => link.href);

/** Shown as a green-dot badge in the hero, the navigation, About, and Contact. */
export const availability = "Open to full-time roles";

/** The 404 page, for a link that leads nowhere (ADR 0024). */
export const notFound = {
  code: "404",
  label: "Page not found",
  title: ["This page", "missed its flight."],
  text: "The link may be old, or there may be a typo in the address. Everything on this site is one page away.",
  home: { label: "Back to home", href: "/" },
  work: { label: "See my work", href: "/#experience" },
};
