"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Chip } from "@/components/ui/chip";
import { ctaVariants } from "@/components/ui/cta";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ui, type Project } from "@/data/profile";
import { useT } from "@/lib/i18n";

/** Problem → approach → stack → results modal. Loaded on first open. */
export function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
}: {
  project: Project | undefined;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88svh] overflow-y-auto p-6 sm:max-w-2xl md:p-10">
        {project && <ProjectDetail project={project} />}
      </DialogContent>
    </Dialog>
  );
}

function DetailBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-t pt-6 md:grid-cols-[8rem_1fr] md:gap-6">
      <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">{label}</h3>
      <div>{children}</div>
    </section>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  const t = useT();
  const results = t(project.results);

  return (
    <article className="space-y-6 text-base">
      <header className="space-y-4 pr-8">
        <p className="font-mono text-xs tracking-wider text-brand uppercase">{t(project.context)}</p>
        <DialogTitle className="font-display text-4xl leading-none font-normal md:text-5xl">{t(project.title)}</DialogTitle>
        <DialogDescription className="text-base text-muted-foreground">{t(project.summary)}</DialogDescription>
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Chip tone="brand">{tag}</Chip>
            </li>
          ))}
        </ul>
      </header>

      <DetailBlock label={t(ui.projects.problem)}>
        <p className="leading-relaxed">{t(project.problem)}</p>
      </DetailBlock>

      <DetailBlock label={t(ui.projects.approach)}>
        <ol className="space-y-2">
          {t(project.approach).map((step, index) => (
            <li key={step} className="flex gap-3 leading-relaxed">
              <span className="pt-0.5 font-mono text-xs text-muted-foreground">{index + 1}.</span>
              {step}
            </li>
          ))}
        </ol>
      </DetailBlock>

      <DetailBlock label={t(ui.projects.stack)}>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Chip>{tech}</Chip>
            </li>
          ))}
        </ul>
      </DetailBlock>

      {results.length > 0 && (
        <DetailBlock label={t(ui.projects.results)}>
          <ul className="space-y-2">
            {results.map((result) => (
              <li key={result} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-brand" />
                {result}
              </li>
            ))}
          </ul>
        </DetailBlock>
      )}

      {(project.links.repo || project.links.demo) && (
        <div className="flex flex-wrap gap-3 border-t pt-6">
          {project.links.repo && (
            <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className={ctaVariants({ variant: "outline", size: "sm" })}>
              <GitHubIcon />
              {t(ui.projects.repo)}
            </a>
          )}
          {project.links.demo && (
            <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className={ctaVariants({ size: "sm" })}>
              {t(ui.projects.demo)}
              <ArrowUpRight />
            </a>
          )}
        </div>
      )}
    </article>
  );
}
