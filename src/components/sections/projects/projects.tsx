"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { cn } from "@/lib/utils";
import { projects, ui, type ProjectTag } from "@/data/profile";
import { useT } from "@/lib/i18n";
import { Section } from "@/components/ui/section";
import { ProjectCard } from "@/components/sections/projects/project-card";
import { useProjectDialog } from "@/components/sections/projects/project-dialog";
import { ctaVariants } from "@/components/ui/cta";
import { ChevronDown } from "lucide-react";

type Filter = "all" | ProjectTag;

/** Cards shown on phones before "show all" (desktop always shows every card). */
const MOBILE_PROJECTS = 6;

// Only tags actually used by a project become filters.
const tags = Array.from(new Set(projects.flatMap((project) => project.tags)));

export function Projects() {
  const t = useT();
  const { openProject } = useProjectDialog();
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);
  const visible = filter === "all" ? projects : projects.filter((project) => project.tags.includes(filter));

  const filters: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: t(ui.projects.all), count: projects.length },
    ...tags.map((tag) => ({ value: tag, label: tag, count: projects.filter((p) => p.tags.includes(tag)).length })),
  ];

  return (
    <Section id="projects" title={ui.projects.title}>
      <div
        role="group"
        aria-label={t(ui.projects.filterLabel)}
        className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:-mx-1 md:mb-10 md:flex-wrap md:overflow-visible md:px-1 md:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {filters.map((item) => {
          const active = filter === item.value;
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.value)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors md:px-4 md:py-2",
                active ? "border-foreground bg-foreground text-background" : "text-muted-foreground hover:border-foreground/40 hover:text-foreground",
              )}
            >
              {item.label}
              <span className={cn("font-mono text-[10px]", active ? "text-background/70" : "text-muted-foreground")}>{item.count}</span>
            </button>
          );
        })}
      </div>

      <m.ul layout className="grid grid-flow-dense grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <m.li
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                project.featured ? "lg:col-span-3" : "lg:col-span-2",
                !showAll && filter === "all" && index >= MOBILE_PROJECTS && "hidden md:block",
              )}
            >
              <ProjectCard project={project} index={projects.indexOf(project)} onOpen={() => openProject(project.id)} />
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>

      {filter === "all" && visible.length > MOBILE_PROJECTS && (
        <button
          type="button"
          onClick={() => setShowAll((value) => !value)}
          aria-expanded={showAll}
          className={ctaVariants({ variant: "outline", className: "mt-6 w-full md:hidden" })}
        >
          {showAll ? t(ui.projects.showLess) : `${t(ui.projects.showAll)} (${visible.length})`}
          <ChevronDown className={cn("transition-transform", showAll && "rotate-180")} />
        </button>
      )}
    </Section>
  );
}
