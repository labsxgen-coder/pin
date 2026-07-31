"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { creators } from "@/lib/data/creators";

export function TrendingCreators() {
  return (
    <section id="creators" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-center gap-2 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Trending Creators
          </h2>
          <p className="max-w-xl text-balance text-muted-foreground">
            Meet a few of the designers, artists, and builders shaping Picend
            today.
          </p>
        </div>

        <div className="scrollbar-none -mx-6 flex gap-4 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
          {creators.slice(0, 5).map((creator, i) => (
            <motion.div
              key={creator.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="w-56 shrink-0 rounded-2xl border border-border bg-card p-5 text-center shadow-sm sm:w-auto"
            >
              <div className="relative mx-auto mb-3 size-16">
                <Image
                  src={creator.avatar}
                  alt={creator.name}
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <div className="flex items-center justify-center gap-1">
                <p className="truncate text-sm font-semibold">{creator.name}</p>
                {creator.verified && (
                  <BadgeCheck className="size-3.5 shrink-0 text-brand" />
                )}
              </div>
              <p className="truncate text-xs text-muted-foreground">
                {creator.profession}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {creator.followers.toLocaleString()} followers
              </p>
              <Button
                size="sm"
                variant="outline"
                className="mt-4 w-full rounded-full"
              >
                Follow
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
