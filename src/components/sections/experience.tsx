"use client";

import { useRef } from "react";
import { m, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experiences, ui } from "@/data/profile";
import { useLocale, useT } from "@/lib/i18n";
import { formatRange } from "@/lib/format";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";
import { useProjectDialog } from "@/components/sections/projects/project-dialog";

export function Experience() {
  const t = useT();
  const locale = useLocale();
  const { openProject } = useProjectDialog();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <Section id="experience" title={ui.experience.title}>
      <ol ref={listRef} className="relative space-y-16 pl-8 md:space-y-20 md:pl-14">
        <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-border md:left-[9px]" />
        <m.span
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-brand md:left-[9px]"
        />

        {experiences.map((item) => (
          <li key={item.id} className="relative">
            <span aria-hidden className="absolute top-2 -left-8 size-[11px] rounded-full border-2 border-brand bg-background md:-left-14 md:size-[19px] md:border-[3px]" />
            <Reveal className="grid grid-cols-1 gap-4 md:grid-cols-[12rem_1fr] md:gap-10">
              <div className="font-mono text-xs leading-relaxed tracking-wider text-muted-foreground uppercase">
                <p className="text-foreground">{formatRange(item.start, item.end, locale, t(ui.education.present))}</p>
                <p>{t(item.location)}</p>
              </div>

              <div>
                <h3 className="font-display text-3xl leading-tight md:text-4xl">{t(item.role)}</h3>
                <p className="mt-1 text-lg">
                  {item.company}
                  {item.mission && <span className="text-muted-foreground"> — {t(item.mission)}</span>}
                </p>

                <ul className="mt-5 max-w-3xl space-y-3">
                  {t(item.highlights).map((highlight) => (
                    <li key={highlight} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-brand" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2">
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
                    className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline"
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
