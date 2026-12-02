"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { projects } from "@/data/profile";
import { OPEN_PROJECT_EVENT } from "@/lib/search-target";

const ProjectDetailDialog = dynamic(
  () => import("@/components/sections/projects/project-detail-dialog").then((mod) => mod.ProjectDetailDialog),
  { ssr: false },
);

type ProjectDialogContextValue = { openProject: (id: string) => void };

const ProjectDialogContext = createContext<ProjectDialogContextValue | null>(null);

export function useProjectDialog() {
  const value = useContext(ProjectDialogContext);
  if (!value) throw new Error("useProjectDialog must be used within ProjectDialogProvider");
  return value;
}

/** Owns the single project detail modal shared by Experience and Projects. */
export function ProjectDialogProvider({ children }: { children: ReactNode }) {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const project = projects.find((item) => item.id === projectId);

  // The command palette lives in the layout, outside this provider: it opens projects via an event.
  useEffect(() => {
    const onOpenProject = (event: Event) => {
      setProjectId((event as CustomEvent<string>).detail);
      setOpen(true);
    };
    window.addEventListener(OPEN_PROJECT_EVENT, onOpenProject);
    return () => window.removeEventListener(OPEN_PROJECT_EVENT, onOpenProject);
  }, []);

  const value = useMemo(
    () => ({
      openProject: (id: string) => {
        setProjectId(id);
        setOpen(true);
      },
    }),
    [],
  );

  return (
    <ProjectDialogContext.Provider value={value}>
      {children}
      {projectId && <ProjectDetailDialog project={project} open={open} onOpenChange={setOpen} />}
    </ProjectDialogContext.Provider>
  );
}
