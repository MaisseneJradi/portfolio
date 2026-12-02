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
          <Reveal key={group.id} id={`skills-${group.id}`} y={12} className="group grid grid-cols-1 gap-3 border-t py-5 md:grid-cols-12 md:gap-8 md:py-7">
            <h3 className="flex items-baseline gap-4 md:col-span-4">
              <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-brand">{pad(index + 1)}</span>
              <span className="font-display text-[1.375rem] leading-tight md:text-3xl">{t(group.label)}</span>
            </h3>
            <ul className="flex flex-wrap gap-1.5 md:col-span-8 md:gap-2 md:pt-1.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border px-2.5 py-1 text-[13px] transition-colors md:px-3 md:py-1.5 md:text-sm hover:border-brand/50 hover:text-foreground"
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
