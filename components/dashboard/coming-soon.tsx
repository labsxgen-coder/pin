"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export function ComingSoon({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center"
      >
        <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-brand/10 text-brand">
          {icon}
        </div>
        <Badge variant="outline" className="mb-3">
          Coming Soon
        </Badge>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          {description}
        </p>
      </motion.div>
    </div>
  );
}
