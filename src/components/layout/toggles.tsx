"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { ctaVariants } from "@/components/ui/cta";
import { ui } from "@/data/profile";
import { setLocale, useLocale, useT } from "@/lib/i18n";

export function ThemeToggle({ className }: { className?: string }) {
  const t = useT();
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label={t(ui.a11y.toggleTheme)}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(ctaVariants({ variant: "ghost", size: "icon" }), className)}
    >
      {/* Icons swap via CSS so the server render never depends on the theme. */}
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </button>
  );
}

export function LanguageToggle({ className }: { className?: string }) {
  const t = useT();
  const locale = useLocale();
  const next = locale === "en" ? "fr" : "en";

  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      className={cn(ctaVariants({ variant: "ghost", size: "icon" }), "font-mono text-xs uppercase", className)}
    >
      {/* Visible code + full spoken label, without an aria-label that mismatches the visible text. */}
      <span aria-hidden>{next}</span>
      <span className="sr-only">{t(ui.a11y.switchLanguage)}</span>
    </button>
  );
}
