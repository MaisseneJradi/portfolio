import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small mono label for tags and tech stacks. */
export function Chip({ children, tone = "default", className }: { children: ReactNode; tone?: "default" | "brand"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none",
        tone === "brand" ? "border-brand/40 text-brand" : "text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
