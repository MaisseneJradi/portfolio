"use client";

import { ArrowUpRight } from "lucide-react";
import { certifications, education, languages, softSkills, ui } from "@/data/profile";
import { useT } from "@/lib/i18n";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";

const eyebrow = "font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase";

export function Education() {
  const t = useT();

  return (
    <Section id="education" title={ui.education.title}>
      <div className="grid grid-cols-1 gap-12 md:gap-16 lg:grid-cols-2 lg:gap-12">
        <ol className="space-y-8 md:space-y-10">
          {education.map((item, index) => (
            <li key={item.id} id={`education-${item.id}`}>
              <Reveal delay={index * 0.08} className="border-t pt-6">
                <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                  <span className="text-foreground">
                    {item.start} — {item.end ?? t(ui.education.present)}
                  </span>
                  <span aria-hidden> · </span>
                  {t(item.location)}
                </p>
                <h3 className="mt-3 font-display text-[1.75rem] leading-tight md:text-4xl">{t(item.degree)}</h3>
                <p className="mt-2 text-muted-foreground md:text-lg">{item.school}</p>
                {item.note && <Chip tone="brand" className="mt-4">{t(item.note)}</Chip>}
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <h3 className="mb-4 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">{t(ui.education.certifications)}</h3>
          <ul className="border-b">
            {certifications.map((cert) => {
              const content = (
                <>
                  <span className="flex-1">
                    <span className="block font-medium">{cert.name}</span>
                    {cert.issuer && <span className="text-sm text-muted-foreground">{cert.issuer}</span>}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{cert.year}</span>
                  {cert.url && <ArrowUpRight aria-hidden className="size-4 text-muted-foreground transition-colors group-hover:text-brand" />}
                </>
              );
              return (
                <li key={cert.id} id={`cert-${cert.id}`} className="border-t">
                  {cert.url ? (
                    <a href={cert.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-4">
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>

      {/* Languages and soft skills, one discreet line each, closing the section. */}
      <Reveal className="mt-12 flex flex-col gap-3 border-t pt-5 text-sm md:mt-16 md:flex-row md:flex-wrap md:gap-x-12">
        <p id="education-languages" className="leading-relaxed">
          <span className={`mr-3 ${eyebrow}`}>{t(ui.about.languages)}</span>
          {languages.map((language, index) => (
            <span key={language.name.en}>
              {index > 0 && <span aria-hidden className="mx-2 text-muted-foreground">·</span>}
              {t(language.name)} <span className="text-muted-foreground">({t(language.level)})</span>
            </span>
          ))}
        </p>
        <p id="education-soft-skills" className="leading-relaxed">
          <span className={`mr-3 ${eyebrow}`}>{t(ui.about.softSkills)}</span>
          {t(softSkills).map((skill, index) => (
            <span key={skill}>
              {index > 0 && <span aria-hidden className="mx-2 text-muted-foreground">·</span>}
              {skill}
            </span>
          ))}
        </p>
      </Reveal>
    </Section>
  );
}
