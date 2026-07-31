"use client";

import * as React from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Flame, Share2, Bookmark, Eye, Calendar } from "lucide-react";
import type { CreativeProject } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ProjectSidebar({ project }: { project: CreativeProject }) {
  const [appreciated, setAppreciated] = React.useState(false);
  const [appreciations, setAppreciations] = React.useState(project.appreciations);
  const [saved, setSaved] = React.useState(false);
  const [following, setFollowing] = React.useState(false);

  function toggleAppreciate() {
    setAppreciated((a) => !a);
    setAppreciations((c) => (appreciated ? c - 1 : c + 1));
  }

  function share() {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href).catch(() => {});
    }
    toast.success("Link copied to clipboard");
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <Image
            src={project.creator.avatar}
            alt={project.creator.name}
            width={44}
            height={44}
            className="size-11 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{project.creator.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {project.creator.profession}
            </p>
          </div>
        </div>
        <Button
          onClick={() => setFollowing((f) => !f)}
          variant={following ? "secondary" : "default"}
          className="mt-4 w-full rounded-full"
        >
          {following ? "Following" : "Follow Creator"}
        </Button>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={toggleAppreciate}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-xl border border-border py-3 text-xs font-medium transition-colors hover:bg-accent",
              appreciated && "border-orange-400 bg-orange-400/10 text-orange-500"
            )}
          >
            <Flame className={cn("size-[18px]", appreciated && "fill-current")} />
            {appreciations.toLocaleString()}
          </button>
          <button
            onClick={() => setSaved((s) => !s)}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-xl border border-border py-3 text-xs font-medium transition-colors hover:bg-accent",
              saved && "border-brand bg-brand/10 text-brand"
            )}
          >
            <Bookmark className={cn("size-[18px]", saved && "fill-current")} />
            Save
          </button>
          <button
            onClick={share}
            className="flex flex-col items-center gap-1.5 rounded-xl border border-border py-3 text-xs font-medium transition-colors hover:bg-accent"
          >
            <Share2 className="size-[18px]" />
            Share
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Eye className="size-3.5" />
              Views
            </span>
            <span className="font-medium text-foreground">
              {project.views.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="size-3.5" />
              Published
            </span>
            <span className="font-medium text-foreground">{project.createdAt}</span>
          </div>
        </div>

        <div className="mt-4 border-t border-border pt-4">
          <p className="mb-2 text-xs font-semibold text-muted-foreground">
            CATEGORY
          </p>
          <Badge variant="secondary" className="rounded-full">
            {project.category}
          </Badge>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold text-muted-foreground">TAGS</p>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="rounded-full">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {project.tools.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold text-muted-foreground">
              TOOLS USED
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <Badge key={tool} variant="outline" className="rounded-full">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
