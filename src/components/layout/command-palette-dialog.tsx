"use client";

import { Fragment, useCallback, useMemo, useState, type ComponentType } from "react";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Briefcase,
  Copy,
  Download,
  FolderGit2,
  GraduationCap,
  Hash,
  Languages,
  Mail,
  SunMoon,
  User,
  Wrench,
} from "lucide-react";
import {
  CommandDialog,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { contact, identity, ui } from "@/data/profile";
import { setLocale, useLocale, useT } from "@/lib/i18n";
import { scrollToSection, sections } from "@/lib/sections";
import { matchesAll, searchGroups, searchSite, type SearchResult } from "@/lib/search";
import { goToTarget } from "@/lib/search-target";
import { useCopy } from "@/hooks/use-copy";

const groupIcons: Record<SearchResult["group"], ComponentType<{ className?: string }>> = {
  about: User,
  experience: Briefcase,
  projects: FolderGit2,
  skills: Wrench,
  education: GraduationCap,
  contact: Mail,
};

const MAX_PER_GROUP = 6;

/** Loaded on first open (cmdk + dialog + search index stay out of the initial bundle). */
export function CommandPaletteDialog({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const t = useT();
  const locale = useLocale();
  const { resolvedTheme, setTheme } = useTheme();
  const { copied, copy } = useCopy(1200);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const searching = query.trim().length > 0;

  const results = useMemo(() => searchSite(query, locale), [query, locale]);
  // Groups appear in order of their best result, so the most relevant section comes first.
  const grouped = useMemo(() => {
    const order = [...new Set(results.map((result) => result.group))];
    return order.map((id) => ({
      id,
      label: searchGroups.find((group) => group.id === id)!.label,
      items: results.filter((result) => result.group === id).slice(0, MAX_PER_GROUP),
    }));
  }, [results]);

  function onQueryChange(value: string) {
    setQuery(value);
    // Keep the highlight on the best match; cmdk would otherwise keep a stale selection.
    const next = searchSite(value, locale);
    setSelected(next[0]?.key ?? "");
  }

  const onOpenChange = useCallback(
    (value: boolean) => {
      setOpen(value);
      if (!value) {
        setQuery("");
        setSelected("");
      }
    },
    [setOpen],
  );

  const run = useCallback(
    (action: () => void) => {
      onOpenChange(false);
      // Let the dialog release focus/scroll lock before acting on the page.
      requestAnimationFrame(action);
    },
    [onOpenChange],
  );

  async function copyEmail() {
    if (await copy(contact.email)) setTimeout(() => onOpenChange(false), 700);
  }

  function downloadCv() {
    if (!identity.cvPath) return;
    const link = document.createElement("a");
    link.href = t(identity.cvPath);
    link.download = "";
    link.click();
  }

  // Commands and links stay reachable while searching, filtered by the same matcher.
  const show = (...labels: string[]) => !searching || matchesAll(query, ...labels);

  const sectionItems = sections.filter((section) => show(section.label.en, section.label.fr));
  const actions = [
    show("copy email copier", t(ui.contact.copyEmail), contact.email) && (
      <CommandItem key="copy" value="action-copy-email" onSelect={copyEmail}>
        <Copy />
        {copied ? t(ui.contact.copied) : `${t(ui.contact.copyEmail)} — ${contact.email}`}
      </CommandItem>
    ),
    identity.cvPath && show("download cv resume télécharger", t(ui.hero.downloadCv)) && (
      <CommandItem key="cv" value="action-download-cv" onSelect={() => run(downloadCv)}>
        <Download />
        {t(ui.hero.downloadCv)}
      </CommandItem>
    ),
    show("toggle theme dark light thème sombre clair", t(ui.command.toggleTheme)) && (
      <CommandItem key="theme" value="action-theme" onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}>
        <SunMoon />
        {t(ui.command.toggleTheme)}
      </CommandItem>
    ),
    show("language langue english français", t(ui.command.switchLanguage)) && (
      <CommandItem key="lang" value="action-language" onSelect={() => run(() => setLocale(locale === "en" ? "fr" : "en"))}>
        <Languages />
        {t(ui.command.switchLanguage)}
      </CommandItem>
    ),
  ].filter(Boolean);
  const links = [
    show("linkedin", t(ui.command.openLinkedIn)) && (
      <CommandItem key="linkedin" value="link-linkedin" onSelect={() => run(() => window.open(contact.linkedin, "_blank", "noopener"))}>
        <ArrowUpRight />
        {t(ui.command.openLinkedIn)}
      </CommandItem>
    ),
    contact.github && show("github", t(ui.command.openGitHub)) && (
      <CommandItem key="github" value="link-github" onSelect={() => run(() => window.open(contact.github, "_blank", "noopener"))}>
        <ArrowUpRight />
        {t(ui.command.openGitHub)}
      </CommandItem>
    ),
  ].filter(Boolean);

  const commandGroups = [
    sectionItems.length > 0 && (
      <CommandGroup key="sections" heading={t(ui.command.sections)}>
        {sectionItems.map((section) => (
          <CommandItem key={section.id} value={`section-${section.id}`} onSelect={() => run(() => scrollToSection(section.id))}>
            <Hash />
            {t(section.label)}
          </CommandItem>
        ))}
      </CommandGroup>
    ),
    actions.length > 0 && (
      <CommandGroup key="actions" heading={t(ui.command.actions)}>
        {actions}
      </CommandGroup>
    ),
    links.length > 0 && (
      <CommandGroup key="links" heading={t(ui.command.links)}>
        {links}
      </CommandGroup>
    ),
  ].filter(Boolean);

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t(ui.command.title)}
      description={t(ui.command.placeholder)}
      className="sm:max-w-xl"
    >
      {/* Filtering is done by searchSite(), so cmdk only handles keyboard navigation. */}
      <Command shouldFilter={false} value={selected} onValueChange={setSelected}>
        <CommandInput placeholder={t(ui.command.placeholder)} value={query} onValueChange={onQueryChange} />
        <CommandList className="max-h-[min(60vh,28rem)]">
          <CommandEmpty>{t(ui.command.empty)}</CommandEmpty>

          {grouped.map((group, index) => {
            const Icon = groupIcons[group.id];
            return (
              <Fragment key={group.id}>
                {index > 0 && <CommandSeparator />}
                <CommandGroup heading={t(group.label)}>
                  {group.items.map((result) => (
                    <ResultItem key={result.key} result={result} icon={Icon} onSelect={() => run(() => goToTarget(result.target))} />
                  ))}
                </CommandGroup>
              </Fragment>
            );
          })}

          {commandGroups.map((group, index) => (
            <Fragment key={index}>
              {(index > 0 || grouped.length > 0) && <CommandSeparator />}
              {group}
            </Fragment>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  );
}

function ResultItem({
  result,
  icon: Icon,
  onSelect,
}: {
  result: SearchResult;
  icon: ComponentType<{ className?: string }>;
  onSelect: () => void;
}) {
  return (
    <CommandItem value={result.key} onSelect={onSelect} className="items-start py-2">
      <Icon className="mt-0.5 text-muted-foreground" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate font-medium">{result.title}</span>
        {result.subtitle && <span className="truncate text-xs text-muted-foreground">{result.subtitle}</span>}
        {result.snippet && (
          <span className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {result.snippet.map((part, index) =>
              part.match ? (
                <mark key={index} className="rounded-sm bg-brand/20 px-0.5 text-foreground">
                  {part.text}
                </mark>
              ) : (
                <Fragment key={index}>{part.text}</Fragment>
              ),
            )}
          </span>
        )}
      </span>
    </CommandItem>
  );
}
