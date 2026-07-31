"use client";

import * as React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { creators } from "@/lib/data/creators";

export function RightRail() {
  const [followed, setFollowed] = React.useState<Set<string>>(new Set());
  const suggestions = creators.slice(5, 9);

  function toggleFollow(id: string) {
    setFollowed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="sticky top-20 space-y-4">
      <div className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-brand via-violet-600 to-indigo-700 p-5 text-white shadow-sm">
        <Sparkles className="size-5" />
        <p className="mt-2 text-sm font-semibold">Subscribe to Premium</p>
        <p className="mt-1 text-xs text-white/80">
          See who viewed your profile, boost your visibility, and unlock 20+
          creator features.
        </p>
        <Button
          size="sm"
          className="mt-4 w-full rounded-full bg-white text-brand hover:bg-white/90"
        >
          Subscribe
        </Button>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <p className="text-sm font-semibold">Who to follow</p>
        <div className="mt-4 space-y-4">
          {suggestions.map((creator) => (
            <div key={creator.id} className="flex items-center gap-3">
              <Image
                src={creator.avatar}
                alt={creator.name}
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{creator.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {creator.profession}
                </p>
              </div>
              <Button
                size="sm"
                variant={followed.has(creator.id) ? "secondary" : "outline"}
                className="rounded-full text-xs"
                onClick={() => toggleFollow(creator.id)}
              >
                {followed.has(creator.id) ? "Following" : "Follow"}
              </Button>
            </div>
          ))}
        </div>
        <button className="mt-4 text-xs font-medium text-brand hover:underline">
          Show more
        </button>
      </div>
    </div>
  );
}
