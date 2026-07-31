"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlus, Video, BarChart3, Layers } from "lucide-react";
import { useSession } from "@/lib/session";
import { PostComposer } from "./post-composer";

const quickActions = [
  { icon: ImagePlus, label: "Photo", color: "text-emerald-500" },
  { icon: Video, label: "Video", color: "text-blue-500" },
  { icon: BarChart3, label: "Poll", color: "text-amber-500" },
  { icon: Layers, label: "Creative Post", color: "text-brand" },
];

export function ComposerTrigger() {
  const { user } = useSession();
  const [open, setOpen] = React.useState(false);

  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-3 rounded-full border border-border bg-background px-4 py-2.5 text-left text-sm text-muted-foreground transition-colors hover:bg-accent"
      >
        <Image
          src={user?.avatar ?? "https://i.pravatar.cc/300"}
          alt={user?.name ?? "Your avatar"}
          width={32}
          height={32}
          className="size-8 rounded-full object-cover"
        />
        Create a post
      </button>

      <div className="mt-3 grid grid-cols-4 gap-1">
        {quickActions.map((action) => (
          <button
            key={action.label}
            onClick={() => setOpen(true)}
            className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent sm:text-sm"
          >
            <action.icon className={`size-4 ${action.color}`} />
            <span className="hidden sm:inline">{action.label}</span>
          </button>
        ))}
      </div>

      <PostComposer open={open} onOpenChange={setOpen} />
    </div>
  );
}
