"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import type { ProjectSection } from "@/lib/types";

export function ProjectSections({ sections }: { sections: ProjectSection[] }) {
  return (
    <div className="space-y-10">
      {sections.map((section, i) => (
        <motion.div
          key={section.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: (i % 3) * 0.05 }}
        >
          {section.type === "text" && (
            <p className="text-balance text-lg leading-relaxed text-foreground/90">
              {section.content}
            </p>
          )}

          {section.type === "image" && section.src && (
            <figure>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={section.src}
                  alt={section.caption ?? ""}
                  fill
                  className="object-cover"
                />
              </div>
              {section.caption && (
                <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                  {section.caption}
                </figcaption>
              )}
            </figure>
          )}

          {section.type === "video" && section.src && (
            <figure>
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
                <Image
                  src={section.src}
                  alt={section.caption ?? ""}
                  fill
                  className="object-cover opacity-80"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-14 items-center justify-center rounded-full bg-white/90 text-black">
                    <Play className="ml-0.5 size-6 fill-current" />
                  </span>
                </div>
              </div>
              {section.caption && (
                <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                  {section.caption}
                </figcaption>
              )}
            </figure>
          )}
        </motion.div>
      ))}
    </div>
  );
}
