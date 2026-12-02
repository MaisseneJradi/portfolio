"use client";

import { about, languages, softSkills, ui } from "@/data/profile";
import { useT } from "@/lib/i18n";
import { pad } from "@/lib/format";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";

export function About() {
  const t = useT();
  const [lead, ...rest] = t(about.story);

  return (
    <Section id="about" title={ui.about.title}>
      <div className="grid grid-cols-1 gap-12 md:gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="space-y-6 lg:col-span-6">
          <p className="font-display text-[1.75rem] leading-tight text-balance md:text-4xl">{lead}</p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="max-w-prose leading-relaxed text-muted-foreground md:text-lg">
              {paragraph}
            </p>
          ))}

          <div className="pt-6">
            <h3 className="mb-4 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">{t(ui.about.languages)}</h3>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
              {languages.map((language) => (
                <div key={language.name.en}>
                  <dt className="font-medium">{t(language.name)}</dt>
                  <dd className="text-sm text-muted-foreground">{t(language.level)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="flex flex-wrap gap-2 pt-2" aria-label={t(ui.about.softSkills)}>
            {t(softSkills).map((skill) => (
              <li key={skill}>
                <Chip>{skill}</Chip>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="lg:col-span-6">
          <h3 className="mb-6 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">{t(ui.about.strengths)}</h3>
          <ul className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2">
            {about.strengths.map((strength, index) => (
              <li key={strength.id} className="bg-background">
                <Reveal delay={index * 0.08} className="group flex h-full flex-col gap-3 p-5 md:gap-4 md:p-6 transition-colors hover:bg-surface md:p-8">
                  <span className="font-mono text-xs text-brand">{pad(index + 1)}</span>
                  <p className="font-display text-2xl leading-tight">{t(strength.title)}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{t(strength.proof)}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
