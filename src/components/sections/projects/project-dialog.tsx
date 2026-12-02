"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { projects } from "@/data/profile";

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
