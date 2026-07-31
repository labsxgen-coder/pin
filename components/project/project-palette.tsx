"use client";

import * as React from "react";
import { toast } from "sonner";
import { Check, Copy } from "lucide-react";

export function ProjectPalette({ colors }: { colors: string[] }) {
  const [copied, setCopied] = React.useState<string | null>(null);

  function copy(hex: string) {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopied(hex);
    toast.success(`Copied ${hex}`);
    setTimeout(() => setCopied(null), 1200);
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {colors.map((hex) => (
        <button
          key={hex}
          onClick={() => copy(hex)}
          className="group flex flex-col items-stretch overflow-hidden rounded-xl border border-border text-left transition-transform hover:-translate-y-1"
        >
          <div
            className="flex h-20 items-center justify-center sm:h-24"
            style={{ backgroundColor: hex }}
          >
            {copied === hex ? (
              <Check className="size-4 text-white mix-blend-difference" />
            ) : (
              <Copy className="size-4 text-white opacity-0 mix-blend-difference transition-opacity group-hover:opacity-100" />
            )}
          </div>
          <div className="bg-card px-3 py-2 text-xs font-medium uppercase text-muted-foreground">
            {hex}
          </div>
        </button>
      ))}
    </div>
  );
}
