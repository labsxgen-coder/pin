"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { CreativeProject } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export function ProjectHero({ project }: { project: CreativeProject }) {
  return (
    <div className="relative h-[52vh] min-h-[340px] w-full overflow-hidden sm:h-[64vh]">
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src={project.cover}
          alt={project.title}
          fill
          priority
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-black/20" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-6 pb-10"
      >
        <Badge className="mb-3 border-none bg-white/15 text-white backdrop-blur">
          {project.category}
        </Badge>
        <h1 className="text-balance text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl">
          {project.title}
        </h1>
      </motion.div>
    </div>
  );
}
