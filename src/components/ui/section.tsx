"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";
import { pad } from "@/lib/format";
import { sectionNumber, sections, type SectionId } from "@/lib/sections";
import type { Localized } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";

type SectionProps = {
  id: SectionId;
  title: Localized;
  children: ReactNode;
  className?: string;
  aside?: ReactNode;
};

/** Page section with the editorial "01 / Label" eyebrow and a serif title. */
export function Section({ id, title, children, className, aside }: SectionProps) {
  const t = useT();
  const label = sections.find((section) => section.id === id)?.label;
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={cn("container-page py-14 md:py-32", className)}>
      <Reveal className="mb-10 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 font-mono text-xs md:mb-4 tracking-[0.2em] text-muted-foreground uppercase">
            <span className="text-brand">{pad(sectionNumber(id))}</span>
            <span aria-hidden> / </span>
            {label && t(label)}
          </p>
          <h2 id={headingId} className="font-display text-[2.75rem] leading-[0.95] sm:text-5xl tracking-tight text-balance md:text-7xl">
            {t(title)}
          </h2>
        </div>
        {aside}
      </Reveal>
      {children}
    </section>
  );
}
