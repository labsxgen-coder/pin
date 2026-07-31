"use client";

import { motion } from "framer-motion";
import {
  Layers,
  Users,
  MessagesSquare,
  Trophy,
  Briefcase,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Showcase Your Work",
    description:
      "Publish immersive, Behance-style project pages with galleries, videos, color palettes, and process breakdowns.",
  },
  {
    icon: Users,
    title: "Build Real Connections",
    description:
      "Follow creators, grow a professional network, and get discovered by studios and collaborators worldwide.",
  },
  {
    icon: MessagesSquare,
    title: "Collaborate in Real Time",
    description:
      "Message teammates, share files, and coordinate on projects without leaving the platform.",
  },
  {
    icon: Trophy,
    title: "Join Challenges",
    description:
      "Participate in creative challenges and community events to sharpen your craft and get noticed.",
  },
  {
    icon: Briefcase,
    title: "Discover Opportunities",
    description:
      "Explore freelance gigs, full-time roles, and project collaborations tailored to your skills.",
  },
  {
    icon: Sparkles,
    title: "Learn From the Best",
    description:
      "Follow industry professionals, attend community events, and level up with feedback from real creators.",
  },
];

export function Features() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Everything creators need, in one place
          </h2>
          <p className="mt-4 text-balance text-muted-foreground">
            Picend brings portfolios, networking, collaboration, and
            opportunity discovery into a single, unified ecosystem.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <feature.icon className="size-5" />
              </div>
              <h3 className="text-base font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
