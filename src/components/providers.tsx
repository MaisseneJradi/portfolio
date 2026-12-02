"use client";

import { useEffect, type ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { LazyMotion, MotionConfig } from "framer-motion";
import { CommandPaletteProvider } from "@/components/layout/command-palette";
import { useLocale } from "@/lib/i18n";

const loadMotionFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

/** Keeps <html lang> in sync with a persisted locale choice. */
function LocaleSync() {
  const locale = useLocale();
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <LazyMotion features={loadMotionFeatures} strict>
        <MotionConfig reducedMotion="user">
          <LocaleSync />
          <CommandPaletteProvider>{children}</CommandPaletteProvider>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}
