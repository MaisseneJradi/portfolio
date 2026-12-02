"use client";

import { ArrowRight } from "lucide-react";
import { about, ui } from "@/data/profile";
import { useT } from "@/lib/i18n";
import { pad } from "@/lib/format";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";

const eyebrow = "font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase";

export function About() {
  const t = useT();

  return (
    <Section id="about" title={ui.about.title}>
      {/* Positioning + story on the left, working principles on the right. */}
      <div className="grid grid-cols-1 gap-12 md:gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="space-y-5 lg:col-span-7">
          <p className="font-display text-[1.75rem] leading-tight text-balance md:text-4xl">{t(about.lead)}</p>
          {t(about.story).map((paragraph) => (
            <p key={paragraph} className="max-w-prose leading-relaxed text-muted-foreground md:text-lg">
              {paragraph}
            </p>
          ))}
        </Reveal>

        {/* Hidden on phones to keep the section short. */}
        <Reveal delay={0.1} className="hidden md:block lg:col-span-5">
          <h3 className={`mb-2 ${eyebrow}`}>{t(ui.about.principles)}</h3>
          <ol>
            {about.principles.map((principle, index) => (
              <li key={principle.id} id={`about-${principle.id}`} className="border-t py-5 first:border-t-0 lg:first:border-t">
                <p className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-brand">{pad(index + 1)}</span>
                  <span className="font-display text-xl leading-tight md:text-2xl">{t(principle.title)}</span>
                </p>
                <p className="mt-2 pl-7 text-sm leading-relaxed text-muted-foreground md:text-base">{t(principle.text)}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      {/* Strengths ordered along the data → AI lifecycle. */}
      <div className="mt-14 md:mt-24">
        <h3 className={`mb-5 md:mb-6 ${eyebrow}`}>{t(ui.about.strengths)}</h3>
        <ol className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {about.strengths.map((strength, index) => (
            <li key={strength.id} id={`about-${strength.id}`} className="bg-background">
              <Reveal delay={index * 0.08} className="group flex h-full flex-col gap-3 p-5 transition-colors hover:bg-surface md:gap-4 md:p-6">
                <span className="flex items-center justify-between font-mono text-xs text-brand">
                  {pad(index + 1)}
                  {index < about.strengths.length - 1 && (
                    <ArrowRight aria-hidden className="hidden size-4 text-muted-foreground transition-colors group-hover:text-brand lg:block" />
                  )}
                </span>
                <p className="font-display text-2xl leading-tight">{t(strength.title)}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{t(strength.proof)}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {strength.tools.map((tool) => (
                    <li key={tool}>
                      <Chip>{tool}</Chip>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
