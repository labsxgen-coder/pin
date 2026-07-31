"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { CreativeProject } from "@/lib/types";

export function RelatedProjects({ projects }: { projects: CreativeProject[] }) {
  if (projects.length === 0) return null;

  return (
    <div>
      <h2 className="mb-5 text-xl font-bold tracking-tight">Related Projects</h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <Link
              href={`/project/${project.slug}`}
              className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.cover}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-2.5 p-3">
                <Image
                  src={project.creator.avatar}
                  alt={project.creator.name}
                  width={28}
                  height={28}
                  className="size-7 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{project.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {project.creator.name}
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
