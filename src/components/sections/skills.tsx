"use client";

import { skillGroups, ui } from "@/data/profile";
import { useT } from "@/lib/i18n";
import { pad } from "@/lib/format";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function Skills() {
  const t = useT();

  return (
    <Section id="skills" title={ui.skills.title}>
      <div className="border-b">
        {skillGroups.map((group, index) => (
          <Reveal key={group.id} y={12} className="group grid grid-cols-1 gap-4 border-t py-7 md:grid-cols-12 md:gap-8">
            <h3 className="flex items-baseline gap-4 md:col-span-4">
              <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-brand">{pad(index + 1)}</span>
              <span className="font-display text-2xl leading-tight md:text-3xl">{t(group.label)}</span>
            </h3>
            <ul className="flex flex-wrap gap-2 md:col-span-8 md:pt-1.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border px-3 py-1.5 text-sm transition-colors hover:border-brand/50 hover:text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
