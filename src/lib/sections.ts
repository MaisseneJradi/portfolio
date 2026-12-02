import { ui } from "@/data/profile";

/** Ordered page sections; ids double as anchor targets. */
export const sections = [
  { id: "about", label: ui.nav.about },
  { id: "experience", label: ui.nav.experience },
  { id: "projects", label: ui.nav.projects },
  { id: "skills", label: ui.nav.skills },
  { id: "education", label: ui.nav.education },
  { id: "contact", label: ui.nav.contact },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export function sectionNumber(id: SectionId): number {
  return sections.findIndex((section) => section.id === id) + 1;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}
