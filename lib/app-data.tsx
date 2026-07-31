"use client";

import * as React from "react";
import type { CreativeProject, PostData } from "@/lib/types";
import { feedPosts } from "@/lib/data/posts";
import { projects as seedProjects } from "@/lib/data/projects";

interface AppDataContextValue {
  posts: PostData[];
  projects: CreativeProject[];
  addPost: (post: PostData) => void;
  addProject: (project: CreativeProject) => void;
  getProjectBySlug: (slug: string) => CreativeProject | undefined;
  getRelatedProjects: (slug: string, count?: number) => CreativeProject[];
}

const AppDataContext = React.createContext<AppDataContextValue | undefined>(
  undefined
);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = React.useState<PostData[]>(feedPosts);
  const [projects, setProjects] = React.useState<CreativeProject[]>(seedProjects);

  const addPost = React.useCallback((post: PostData) => {
    setPosts((prev) => [post, ...prev]);
  }, []);

  const addProject = React.useCallback((project: CreativeProject) => {
    setProjects((prev) => [project, ...prev]);
  }, []);

  const getProjectBySlug = React.useCallback(
    (slug: string) => projects.find((p) => p.slug === slug),
    [projects]
  );

  const getRelatedProjects = React.useCallback(
    (slug: string, count = 3) =>
      projects.filter((p) => p.slug !== slug).slice(0, count),
    [projects]
  );

  const value = React.useMemo<AppDataContextValue>(
    () => ({
      posts,
      projects,
      addPost,
      addProject,
      getProjectBySlug,
      getRelatedProjects,
    }),
    [posts, projects, addPost, addProject, getProjectBySlug, getRelatedProjects]
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = React.useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used within AppDataProvider");
  return ctx;
}
