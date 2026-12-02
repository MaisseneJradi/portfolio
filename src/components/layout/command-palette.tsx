"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

const CommandPaletteDialog = dynamic(
  () => import("@/components/layout/command-palette-dialog").then((mod) => mod.CommandPaletteDialog),
  { ssr: false },
);

type PaletteContextValue = { open: boolean; setOpen: (open: boolean) => void };

const PaletteContext = createContext<PaletteContextValue | null>(null);

export function useCommandPalette() {
  const value = useContext(PaletteContext);
  if (!value) throw new Error("useCommandPalette must be used within CommandPaletteProvider");
  return value;
}

/** Owns palette state and the Cmd/Ctrl+K shortcut; the dialog loads on first open. */
export function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [open, setOpenState] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const setOpen = useCallback((value: boolean) => {
    if (value) setLoaded(true);
    setOpenState(value);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setLoaded(true);
        setOpenState((value) => !value);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const value = useMemo(() => ({ open, setOpen }), [open, setOpen]);

  return (
    <PaletteContext.Provider value={value}>
      {children}
      {loaded && <CommandPaletteDialog open={open} setOpen={setOpen} />}
    </PaletteContext.Provider>
  );
}
