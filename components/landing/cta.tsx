"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-violet-600 to-indigo-700 px-8 py-16 text-center shadow-xl sm:px-16"
      >
        <div
          aria-hidden
          className="absolute -right-24 -top-24 size-72 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 -left-24 size-72 rounded-full bg-cyan-300/10 blur-3xl"
        />
        <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Your creativity deserves a home.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-white/80">
          Join thousands of creators building portfolios, careers, and
          communities on Picend.
        </p>
        <Button
          size="lg"
          asChild
          className="group mt-8 rounded-full bg-white px-7 text-brand hover:bg-white/90"
        >
          <Link href="/signup">
            Get Started for Free
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </motion.div>
    </section>
  );
}
