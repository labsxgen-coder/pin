"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { creators } from "@/lib/data/creators";
import { projects } from "@/lib/data/projects";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl"
      >
        <div className="h-[480px] w-[780px] rounded-full bg-gradient-to-tr from-brand/40 via-fuchsia-400/20 to-cyan-300/30 opacity-60" />
      </div>

      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
        >
          <Sparkles className="size-3.5 text-brand" />
          Now in early access for creators worldwide
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-balance text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl"
        >
          Socialize Your{" "}
          <span className="bg-gradient-to-r from-brand via-violet-500 to-cyan-500 bg-clip-text text-transparent">
            Creativity
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mx-auto mt-6 max-w-xl text-balance text-lg text-muted-foreground"
        >
          Connect with creative professionals, students, artists, designers,
          developers, and innovators. Showcase your work, collaborate on
          projects, and grow your creative journey.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button size="lg" asChild className="group rounded-full px-7">
            <Link href="/signup">
              Join Now
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full px-7">
            <Link href="/login">
              <Compass className="size-4" />
              Explore Creators
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <div className="flex -space-x-3">
            {creators.slice(0, 5).map((c) => (
              <Image
                key={c.id}
                src={c.avatar}
                alt={c.name}
                width={36}
                height={36}
                className="size-9 rounded-full border-2 border-background object-cover"
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Joined by <span className="font-semibold text-foreground">40,000+</span>{" "}
            creators
          </p>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-16 max-w-5xl">
        <FloatingShowcase />
      </div>
    </section>
  );
}

function FloatingShowcase() {
  const featured = projects.slice(0, 3);
  return (
    <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-3">
      {featured.map((project, i) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.12 }}
          whileHover={{ y: -8 }}
          className={
            "group overflow-hidden rounded-2xl border border-border bg-card shadow-lg " +
            (i === 1 ? "sm:-translate-y-6" : "")
          }
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={project.cover}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex items-center gap-3 p-4">
            <Image
              src={project.creator.avatar}
              alt={project.creator.name}
              width={32}
              height={32}
              className="size-8 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{project.title}</p>
              <p className="truncate text-xs text-muted-foreground">
                {project.creator.name}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
