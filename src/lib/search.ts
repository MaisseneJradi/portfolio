import {
  about,
  certifications,
  contact,
  education,
  experiences,
  identity,
  languages,
  projects,
  skillGroups,
  softSkills,
  ui,
  type Locale,
  type Localized,
} from "@/data/profile";
import { displayUrl, formatRange } from "@/lib/format";
import type { SearchTarget } from "@/lib/search-target";

/*
 * Full-text search over every section of the site, built from the same data
 * the page renders. Matching is accent- and case-insensitive, runs on both
 * locales (so "vision par ordinateur" finds a result in English too), and
 * every query word must appear in the entry.
 */

export type SearchGroup = "about" | "experience" | "projects" | "skills" | "education" | "contact";

export const searchGroups: { id: SearchGroup; label: Localized }[] = [
  { id: "about", label: ui.nav.about },
  { id: "experience", label: ui.nav.experience },
  { id: "projects", label: ui.nav.projects },
  { id: "skills", label: ui.nav.skills },
  { id: "education", label: ui.education.title },
  { id: "contact", label: ui.nav.contact },
];

type Entry = {
  key: string;
  group: SearchGroup;
  title: string;
  subtitle: string;
  /** Text shown as the match snippet, in the active locale. */
  body: string[];
  /** Other-locale text: searchable but never displayed. */
  extra: string;
  target: SearchTarget;
};

export type SnippetPart = { text: string; match: boolean };

export type SearchResult = {
  key: string;
  group: SearchGroup;
  title: string;
  subtitle: string;
  snippet: SnippetPart[] | null;
  target: SearchTarget;
};

const other = (locale: Locale): Locale => (locale === "en" ? "fr" : "en");

/** Builds the index for one display locale. */
function buildEntries(locale: Locale): Entry[] {
  const alt = other(locale);
  const both = (value: Localized) => ({ shown: value[locale], hidden: value[alt] });
  const entries: Entry[] = [];

  // About
  entries.push({
    key: "about-intro",
    group: "about",
    title: ui.nav.about[locale],
    subtitle: about.lead[locale],
    body: [about.lead[locale], ...about.story[locale]],
    extra: [about.lead[alt], ...about.story[alt]].join(" "),
    target: { kind: "section", id: "about" },
  });
  for (const strength of about.strengths) {
    entries.push({
      key: `about-${strength.id}`,
      group: "about",
      title: strength.title[locale],
      subtitle: ui.about.strengths[locale],
      body: [strength.proof[locale], strength.tools.join(", ")],
      extra: `${strength.title[alt]} ${strength.proof[alt]}`,
      target: { kind: "anchor", id: `about-${strength.id}`, section: "about" },
    });
  }
  for (const principle of about.principles) {
    entries.push({
      key: `about-${principle.id}`,
      group: "about",
      title: principle.title[locale],
      subtitle: ui.about.principles[locale],
      body: [principle.text[locale]],
      extra: `${principle.title[alt]} ${principle.text[alt]}`,
      target: { kind: "anchor", id: `about-${principle.id}`, section: "about" },
    });
  }
  entries.push({
    key: "education-languages",
    group: "education",
    title: ui.about.languages[locale],
    subtitle: ui.education.title[locale],
    body: [languages.map((item) => `${item.name[locale]} (${item.level[locale]})`).join(" · ")],
    extra: languages.map((item) => `${item.name[alt]} ${item.level[alt]}`).join(" "),
    target: { kind: "anchor", id: "education-languages", section: "education" },
  });
  entries.push({
    key: "education-soft-skills",
    group: "education",
    title: ui.about.softSkills[locale],
    subtitle: ui.education.title[locale],
    body: [softSkills[locale].join(" · ")],
    extra: softSkills[alt].join(" "),
    target: { kind: "anchor", id: "education-soft-skills", section: "education" },
  });

  // Experience
  for (const item of experiences) {
    const role = both(item.role);
    entries.push({
      key: `experience-${item.id}`,
      group: "experience",
      title: role.shown,
      subtitle: [item.company, item.mission?.[locale]].filter(Boolean).join(" — "),
      body: [...item.highlights[locale], item.stack.join(", "), `${formatRange(item.start, item.end, locale, ui.education.present[locale])} · ${item.location[locale]}`],
      extra: [role.hidden, item.mission?.[alt] ?? "", ...item.highlights[alt], item.location[alt]].join(" "),
      target: { kind: "experience", id: item.id },
    });
  }

  // Projects
  for (const project of projects) {
    entries.push({
      key: `project-${project.id}`,
      group: "projects",
      title: project.title[locale],
      subtitle: project.context[locale],
      body: [
        project.summary[locale],
        project.problem[locale],
        ...project.approach[locale],
        ...project.results[locale],
        project.stack.join(", "),
        project.tags.join(", "),
      ],
      extra: [project.title[alt], project.context[alt], project.summary[alt], project.problem[alt], ...project.approach[alt], ...project.results[alt]].join(" "),
      target: { kind: "project", id: project.id },
    });
  }

  // Skills
  for (const group of skillGroups) {
    entries.push({
      key: `skills-${group.id}`,
      group: "skills",
      title: group.label[locale],
      subtitle: ui.nav.skills[locale],
      body: [group.items.join(" · ")],
      extra: group.label[alt],
      target: { kind: "anchor", id: `skills-${group.id}`, section: "skills" },
    });
  }

  // Education & certifications
  for (const item of education) {
    entries.push({
      key: `education-${item.id}`,
      group: "education",
      title: item.degree[locale],
      subtitle: item.school,
      body: [[item.note?.[locale], `${item.start} — ${item.end ?? ui.education.present[locale]}`, item.location[locale]].filter(Boolean).join(" · ")],
      extra: [item.degree[alt], item.note?.[alt] ?? "", item.location[alt], item.shortName].join(" "),
      target: { kind: "anchor", id: `education-${item.id}`, section: "education" },
    });
  }
  for (const cert of certifications) {
    entries.push({
      key: `cert-${cert.id}`,
      group: "education",
      title: cert.name,
      subtitle: [ui.education.certifications[locale], cert.issuer, cert.year].filter(Boolean).join(" · "),
      body: [],
      extra: ui.education.certifications[alt],
      target: { kind: "anchor", id: `cert-${cert.id}`, section: "education" },
    });
  }

  // Contact
  entries.push({
    key: "contact",
    group: "contact",
    title: ui.contact.title[locale],
    subtitle: contact.email,
    body: [
      ui.contact.intro[locale],
      identity.availability[locale],
      contact.email,
      displayUrl(contact.linkedin),
      ...(contact.github ? [displayUrl(contact.github)] : []),
      ...(contact.phone.public ? [contact.phone.value] : []),
      identity.location[locale],
    ],
    extra: [ui.contact.intro[alt], identity.availability[alt], identity.location[alt], "email linkedin github"].join(" "),
    target: { kind: "section", id: "contact" },
  });

  return entries;
}

/* -------------------------------------------------------------------------- */
/*                                  Matching                                  */
/* -------------------------------------------------------------------------- */

/** Lowercase + strip accents, keeping a map back to the original indices. */
function fold(text: string): { folded: string; map: number[] } {
  let folded = "";
  const map: number[] = [];
  for (let i = 0; i < text.length; i++) {
    const piece = text[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    for (let j = 0; j < piece.length; j++) {
      folded += piece[j];
      map.push(i);
    }
  }
  return { folded, map };
}

const simpleFold = (text: string) => fold(text).folded;

export function tokenize(query: string): string[] {
  return simpleFold(query)
    .split(/[\s,;/]+/)
    .filter((token) => token.length > 0);
}

const SNIPPET_RADIUS = 70;

/** Window of `text` around the first match, with every token occurrence marked. */
function snippet(text: string, tokens: string[]): SnippetPart[] | null {
  const { folded, map } = fold(text);
  const first = Math.min(...tokens.map((token) => folded.indexOf(token)).filter((index) => index >= 0));
  if (!Number.isFinite(first)) return null;

  const start = Math.max(0, map[first] - SNIPPET_RADIUS);
  const end = Math.min(text.length, map[first] + SNIPPET_RADIUS * 1.6);
  // Collect match ranges in original indices.
  const ranges: [number, number][] = [];
  for (const token of tokens) {
    let at = folded.indexOf(token);
    while (at >= 0) {
      ranges.push([map[at], map[at + token.length - 1] + 1]);
      at = folded.indexOf(token, at + token.length);
    }
  }
  ranges.sort((a, b) => a[0] - b[0]);

  const parts: SnippetPart[] = [];
  let cursor = start;
  for (const [from, to] of ranges) {
    if (to <= cursor || from >= end) continue;
    const a = Math.max(from, cursor);
    if (a > cursor) parts.push({ text: text.slice(cursor, a), match: false });
    const b = Math.min(to, end);
    parts.push({ text: text.slice(a, b), match: true });
    cursor = b;
  }
  if (cursor < end) parts.push({ text: text.slice(cursor, end), match: false });
  if (start > 0) parts.unshift({ text: "…", match: false });
  if (end < text.length) parts.push({ text: "…", match: false });
  return parts;
}

const cache = new Map<Locale, { entry: Entry; title: string; subtitle: string; all: string }[]>();

function indexFor(locale: Locale) {
  let index = cache.get(locale);
  if (!index) {
    index = buildEntries(locale).map((entry) => ({
      entry,
      title: simpleFold(entry.title),
      subtitle: simpleFold(entry.subtitle),
      all: simpleFold([entry.title, entry.subtitle, ...entry.body, entry.extra].join(" ")),
    }));
    cache.set(locale, index);
  }
  return index;
}

/** Ranked results: title hits first, then subtitle, then body. */
export function searchSite(query: string, locale: Locale, limit = 40): SearchResult[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const scored: { result: SearchResult; score: number }[] = [];
  for (const item of indexFor(locale)) {
    if (!tokens.every((token) => item.all.includes(token))) continue;

    let score = 0;
    for (const token of tokens) {
      if (item.title.includes(token)) score += item.title.startsWith(token) ? 15 : 10;
      else if (item.subtitle.includes(token)) score += 4;
      else score += 1;
    }

    // Snippet from the body chunk holding the most query words.
    const best = item.entry.body
      .map((chunk) => ({ chunk, hits: tokens.filter((token) => simpleFold(chunk).includes(token)).length }))
      .filter((candidate) => candidate.hits > 0)
      .sort((a, b) => b.hits - a.hits)[0];

    scored.push({
      score,
      result: {
        key: item.entry.key,
        group: item.entry.group,
        title: item.entry.title,
        subtitle: item.entry.subtitle,
        snippet: best ? snippet(best.chunk, tokens) : null,
        target: item.entry.target,
      },
    });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.result);
}

/** Plain accent-insensitive "contains every word" test, for commands and links. */
export function matchesAll(query: string, ...texts: string[]): boolean {
  const tokens = tokenize(query);
  const hay = simpleFold(texts.join(" "));
  return tokens.every((token) => hay.includes(token));
}
