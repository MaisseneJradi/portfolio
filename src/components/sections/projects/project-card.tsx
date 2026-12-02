"use client";

import type { PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { pad } from "@/lib/format";
import { useT } from "@/lib/i18n";
import { ui, type Project } from "@/data/profile";
import { Chip } from "@/components/ui/chip";
import { GitHubIcon } from "@/components/ui/brand-icons";

const MAX_STACK = 4;

/** Tracks the cursor in CSS vars for the spotlight hover (no re-renders). */
function trackSpotlight(event: PointerEvent<HTMLButtonElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const t = useT();
  const extra = project.stack.length - MAX_STACK;

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerMove={trackSpotlight}
      className={cn(
        "group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-card p-5 text-left transition-[transform,border-color,box-shadow] duration-500 ease-out md:p-8",
        "hover:-translate-y-1 hover:border-foreground/20 hover:shadow-[0_24px_60px_-30px_rgb(0_0_0/0.5)] motion-reduce:hover:translate-y-0",
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklab, var(--brand) 10%, transparent), transparent 70%)" }}
      />

      <span className="relative flex items-start justify-between gap-4">
        <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          <span className="text-brand">P/{pad(index + 1)}</span> · {t(project.context)}
        </span>
        <span className="flex shrink-0 items-center gap-2 text-muted-foreground">
          {project.links.repo && (
            <span className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase">
              <GitHubIcon className="size-3" />
              {t(ui.projects.code)}
            </span>
          )}
          <ArrowUpRight aria-hidden className="size-5 transition-all duration-300 group-hover:rotate-45 group-hover:text-brand" />
        </span>
      </span>

      <span className={cn("relative mt-5 font-display leading-[1.05] text-balance md:mt-8", project.featured ? "text-[1.75rem] md:text-4xl" : "text-2xl md:text-3xl")}>
        {t(project.title)}
      </span>
      <span className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{t(project.summary)}</span>

      <span className="relative mt-auto flex flex-wrap gap-1.5 pt-6 md:gap-2 md:pt-8">
        {project.tags.map((tag) => (
          <Chip key={tag} tone="brand">
            {tag}
          </Chip>
        ))}
        {project.stack.slice(0, MAX_STACK).map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
        {extra > 0 && <Chip>+{extra}</Chip>}
      </span>
      <span className="sr-only">{t(ui.projects.open)}</span>
    </button>
  );
}
