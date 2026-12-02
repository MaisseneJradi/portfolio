"use client";

import { useCallback } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, Copy, Download, Hash, Languages, SunMoon } from "lucide-react";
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
import { useCopy } from "@/hooks/use-copy";

/** Loaded on first open (cmdk + dialog stay out of the initial bundle). */
export function CommandPaletteDialog({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const t = useT();
  const locale = useLocale();
  const { resolvedTheme, setTheme } = useTheme();
  const { copied, copy } = useCopy(1200);

  const run = useCallback(
    (action: () => void) => {
      setOpen(false);
      // Let the dialog release focus/scroll lock before acting on the page.
      requestAnimationFrame(action);
    },
    [setOpen],
  );

  async function copyEmail() {
    if (await copy(contact.email)) setTimeout(() => setOpen(false), 700);
  }

  function downloadCv() {
    if (!identity.cvPath) return;
    const link = document.createElement("a");
    link.href = identity.cvPath;
    link.download = "";
    link.click();
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen} title={t(ui.command.title)} description={t(ui.command.placeholder)}>
      <Command>
        <CommandInput placeholder={t(ui.command.placeholder)} />
        <CommandList>
          <CommandEmpty>{t(ui.command.empty)}</CommandEmpty>
          <CommandGroup heading={t(ui.command.sections)}>
            {sections.map((section) => (
              <CommandItem key={section.id} value={`${section.label.en} ${section.label.fr}`} onSelect={() => run(() => scrollToSection(section.id))}>
                <Hash />
                {t(section.label)}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading={t(ui.command.actions)}>
            <CommandItem value="copy email" onSelect={copyEmail}>
              <Copy />
              {copied ? t(ui.contact.copied) : `${t(ui.contact.copyEmail)} — ${contact.email}`}
            </CommandItem>
            {identity.cvPath && (
              <CommandItem value="download cv resume" onSelect={() => run(downloadCv)}>
                <Download />
                {t(ui.hero.downloadCv)}
              </CommandItem>
            )}
            <CommandItem value="toggle theme dark light" onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}>
              <SunMoon />
              {t(ui.command.toggleTheme)}
            </CommandItem>
            <CommandItem value="language langue english français" onSelect={() => run(() => setLocale(locale === "en" ? "fr" : "en"))}>
              <Languages />
              {t(ui.command.switchLanguage)}
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading={t(ui.command.links)}>
            <CommandItem value="linkedin" onSelect={() => run(() => window.open(contact.linkedin, "_blank", "noopener"))}>
              <ArrowUpRight />
              {t(ui.command.openLinkedIn)}
            </CommandItem>
            {contact.github && (
              <CommandItem value="github" onSelect={() => run(() => window.open(contact.github, "_blank", "noopener"))}>
                <ArrowUpRight />
                {t(ui.command.openGitHub)}
              </CommandItem>
            )}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
