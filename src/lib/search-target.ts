import { scrollToSection } from "@/lib/sections";

/** Where a search result leads. Kept tiny: imported by page sections too. */
export type SearchTarget =
  | { kind: "section"; id: string }
  | { kind: "anchor"; id: string; section: string }
  | { kind: "project"; id: string }
  | { kind: "experience"; id: string };

/** Window events let the palette (mounted in the layout) drive page widgets. */
export const OPEN_PROJECT_EVENT = "portfolio:open-project";
export const EXPAND_EXPERIENCE_EVENT = "portfolio:expand-experience";

function flash(element: HTMLElement) {
  element.classList.remove("search-flash");
  void element.offsetWidth; // restart the animation
  element.classList.add("search-flash");
  window.setTimeout(() => element.classList.remove("search-flash"), 1800);
}

function scrollToElement(id: string, fallbackSection: string) {
  const element = document.getElementById(id);
  // Hidden on this breakpoint (e.g. "How I work" on phones): go to the section instead.
  if (!element || element.offsetParent === null) return scrollToSection(fallbackSection);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  flash(element);
}

export function goToTarget(target: SearchTarget) {
  switch (target.kind) {
    case "section":
      return scrollToSection(target.id);
    case "anchor":
      return scrollToElement(target.id, target.section);
    case "project":
      window.dispatchEvent(new CustomEvent(OPEN_PROJECT_EVENT, { detail: target.id }));
      return;
    case "experience":
      // Expand collapsed bullets (phones) before scrolling to the entry.
      window.dispatchEvent(new CustomEvent(EXPAND_EXPERIENCE_EVENT, { detail: target.id }));
      requestAnimationFrame(() => scrollToElement(`experience-${target.id}`, "experience"));
      return;
  }
}
