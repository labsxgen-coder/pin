"use client";

import * as React from "react";
import {
  ThumbsUp,
  Heart,
  Flame,
  Lightbulb,
  Sparkles,
  HandHeart,
  MessageCircle,
  Share2,
  Bookmark,
} from "lucide-react";
import type { ReactionType } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export const reactionMeta: Record<
  ReactionType,
  { icon: typeof ThumbsUp; label: string; color: string }
> = {
  like: { icon: ThumbsUp, label: "Like", color: "text-blue-500" },
  love: { icon: Heart, label: "Love", color: "text-rose-500" },
  fire: { icon: Flame, label: "Fire", color: "text-orange-500" },
  idea: { icon: Lightbulb, label: "Idea", color: "text-amber-500" },
  amazing: { icon: Sparkles, label: "Amazing", color: "text-violet-500" },
  support: { icon: HandHeart, label: "Support", color: "text-emerald-500" },
};

interface PostActionsProps {
  liked: boolean;
  reaction: ReactionType;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  bookmarked: boolean;
  onToggleLike: (reaction: ReactionType) => void;
  onToggleBookmark: () => void;
  onToggleComments?: () => void;
}

export function PostActions({
  liked,
  reaction,
  likeCount,
  commentCount,
  shareCount,
  bookmarked,
  onToggleLike,
  onToggleBookmark,
  onToggleComments,
}: PostActionsProps) {
  const [pickerOpen, setPickerOpen] = React.useState(false);
  const ActiveIcon = reactionMeta[reaction].icon;

  return (
    <div className="flex items-center justify-between border-t border-border px-2 py-1">
      <div
        className="relative"
        onMouseEnter={() => setPickerOpen(true)}
        onMouseLeave={() => setPickerOpen(false)}
      >
        {pickerOpen && (
          <div className="absolute bottom-full left-0 z-10 mb-1 flex items-center gap-1 rounded-full border border-border bg-popover px-2 py-1.5 shadow-lg">
            {(Object.keys(reactionMeta) as ReactionType[]).map((key) => {
              const meta = reactionMeta[key];
              return (
                <Tooltip key={key}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={() => {
                        onToggleLike(key);
                        setPickerOpen(false);
                      }}
                      className="flex size-8 items-center justify-center rounded-full transition-transform hover:scale-125"
                    >
                      <meta.icon className={cn("size-[18px]", meta.color)} />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>{meta.label}</TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        )}
        <button
          type="button"
          onClick={() => onToggleLike(reaction)}
          className={cn(
            "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent",
            liked && reactionMeta[reaction].color
          )}
        >
          <ActiveIcon className={cn("size-[18px]", liked && "fill-current")} />
          {likeCount.toLocaleString()}
        </button>
      </div>

      <button
        type="button"
        onClick={onToggleComments}
        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent"
      >
        <MessageCircle className="size-[18px]" />
        {commentCount.toLocaleString()}
      </button>

      <button
        type="button"
        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent"
      >
        <Share2 className="size-[18px]" />
        {shareCount.toLocaleString()}
      </button>

      <button
        type="button"
        onClick={onToggleBookmark}
        className={cn(
          "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent",
          bookmarked && "text-brand"
        )}
      >
        <Bookmark className={cn("size-[18px]", bookmarked && "fill-current")} />
      </button>
    </div>
  );
}
