"use client";

import { useEffect, useRef, useState } from "react";
import { m, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { experiences, ui } from "@/data/profile";
import { useLocale, useT } from "@/lib/i18n";
import { formatRange } from "@/lib/format";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";
import { useProjectDialog } from "@/components/sections/projects/project-dialog";
import { cn } from "@/lib/utils";
import { EXPAND_EXPERIENCE_EVENT } from "@/lib/search-target";

const MOBILE_HIGHLIGHTS = 2;

export function Experience() {
  const t = useT();
  const locale = useLocale();
  const { openProject } = useProjectDialog();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  // On phones only the first bullets are shown until the entry is expanded.
  const [expanded, setExpanded] = useState<string[]>([]);
  const toggle = (id: string) => setExpanded((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  // A search result pointing at an entry unfolds its bullets first.
  useEffect(() => {
    const onExpand = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      setExpanded((ids) => (ids.includes(id) ? ids : [...ids, id]));
    };
    window.addEventListener(EXPAND_EXPERIENCE_EVENT, onExpand);
    return () => window.removeEventListener(EXPAND_EXPERIENCE_EVENT, onExpand);
  }, []);

  return (
    <Section id="experience" title={ui.experience.title}>
      <ol ref={listRef} className="relative space-y-12 pl-7 md:space-y-20 md:pl-14">
        <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-border md:left-[9px]" />
        <m.span
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-brand md:left-[9px]"
        />

        {experiences.map((item) => (
          <li key={item.id} id={`experience-${item.id}`} className="relative">
            <span aria-hidden className="absolute top-2 -left-7 size-[11px] rounded-full border-2 border-brand bg-background md:-left-14 md:size-[19px] md:border-[3px]" />
            <Reveal className="grid grid-cols-1 gap-2 md:grid-cols-[12rem_1fr] md:gap-10">
              <div className="font-mono text-xs leading-relaxed tracking-wider text-muted-foreground uppercase">
                <p className="text-foreground">{formatRange(item.start, item.end, locale, t(ui.education.present))}</p>
                <p>{t(item.location)}</p>
              </div>

              <div>
                <h3 className="font-display text-[1.75rem] leading-tight md:text-4xl">{t(item.role)}</h3>
                <p className="mt-1 md:text-lg">
                  {item.company}
                  {item.mission && <span className="text-muted-foreground"> — {t(item.mission)}</span>}
                </p>

                <ul id={`${item.id}-highlights`} className="mt-4 max-w-3xl space-y-3 md:mt-5">
                  {t(item.highlights).map((highlight, index) => (
                    <li
                      key={highlight}
                      className={cn(
                        "flex gap-3 text-[15px] leading-relaxed text-muted-foreground md:text-base",
                        index >= MOBILE_HIGHLIGHTS && !expanded.includes(item.id) && "hidden md:flex",
                      )}
                    >
                      <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-brand" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                {t(item.highlights).length > MOBILE_HIGHLIGHTS && (
                  <button
                    type="button"
                    aria-expanded={expanded.includes(item.id)}
                    aria-controls={`${item.id}-highlights`}
                    onClick={() => toggle(item.id)}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-foreground md:hidden"
                  >
                    {expanded.includes(item.id) ? t(ui.experience.showLess) : t(ui.experience.showMore)}
                    <ChevronDown className={cn("size-4 transition-transform", expanded.includes(item.id) && "rotate-180")} />
                  </button>
                )}

                <ul className="mt-5 flex flex-wrap gap-1.5 md:mt-6 md:gap-2">
                  {item.stack.map((tech) => (
                    <li key={tech}>
                      <Chip>{tech}</Chip>
                    </li>
                  ))}
                </ul>

                {item.projectId && (
                  <button
                    type="button"
                    onClick={() => openProject(item.projectId!)}
                    className="group mt-5 inline-flex items-center gap-1.5 md:mt-6 text-sm font-medium text-brand underline-offset-4 hover:underline"
                  >
                    {t(ui.experience.seeProject)}
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
