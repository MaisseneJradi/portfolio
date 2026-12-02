"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { identity, ui } from "@/data/profile";
import { useT } from "@/lib/i18n";
import { pad } from "@/lib/format";
import { sections } from "@/lib/sections";
import { useActiveSection } from "@/hooks/use-active-section";
import { ctaVariants } from "@/components/ui/cta";
import { useCommandPalette } from "@/components/layout/command-palette";
import { LanguageToggle, ThemeToggle } from "@/components/layout/toggles";

const sectionIds = sections.map((section) => section.id);

function useIsMac() {
  return useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false,
  );
}

export function Navbar() {
  const t = useT();
  const active = useActiveSection(sectionIds);
  const { setOpen: openPalette } = useCommandPalette();
  const isMac = useIsMac();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 24));

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b border-transparent transition-[background-color,border-color] duration-300",
        (scrolled || menuOpen) && "border-border bg-background/80 backdrop-blur-md",
      )}
    >
      <nav aria-label={t(ui.a11y.primaryNav)} className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-2xl leading-none tracking-tight" aria-label={`${identity.firstName} ${identity.lastName}`}>
          {identity.firstName[0]}
          {identity.lastName[0]}
          <span className="text-brand">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {sections.map((section) => {
            const isActive = active === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-sm transition-colors",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive && (
                    <m.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-muted"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {t(section.label)}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => openPalette(true)}
            className={cn(ctaVariants({ variant: "outline", size: "sm" }), "hidden gap-3 pr-2 text-muted-foreground sm:inline-flex")}
          >
            <Search />
            <span>{t(ui.command.trigger)}</span>
            <kbd className="rounded-md border px-1.5 py-0.5 font-mono text-[10px] tracking-wider">{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <button
            type="button"
            onClick={() => openPalette(true)}
            aria-label={t(ui.command.trigger)}
            className={cn(ctaVariants({ variant: "ghost", size: "icon" }), "sm:hidden")}
          >
            <Search />
          </button>
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className={cn(ctaVariants({ variant: "ghost", size: "icon" }), "lg:hidden")}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={t(menuOpen ? ui.a11y.closeMenu : ui.a11y.openMenu)}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id={menuId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="container-page flex flex-col pb-6">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-baseline gap-4 border-b py-4 font-display text-3xl",
                      active === section.id ? "text-brand" : "text-foreground",
                    )}
                  >
                    <span className="font-mono text-xs text-muted-foreground">{pad(index + 1)}</span>
                    {t(section.label)}
                  </a>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
