import { create } from "zustand";
import { persist } from "zustand/middleware";
import { initialProjects, type Project } from "@/data/projects";

interface ProjectState {
  projects: Project[];
  addProject: (p: Project) => void;
  updateProject: (id: string, patch: Partial<Project>) => void;
  removeProject: (id: string) => void;
  clear: () => void;
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set) => ({
      projects: initialProjects,
      addProject: (p) => set((state) => ({ projects: [p, ...state.projects] })),
      updateProject: (id, patch) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...patch } : p,
          ),
        })),
      removeProject: (id) =>
        set((state) => ({ projects: state.projects.filter((p) => p.id !== id) })),
      clear: () => set({ projects: [] }),
    }),
    { name: "aether.projects" },
  ),
);
