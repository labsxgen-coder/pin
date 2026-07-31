"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Clock } from "lucide-react";
import type { PollPostData, ReactionType } from "@/lib/types";
import { useSession } from "@/lib/session";
import { PostHeader } from "./post-header";
import { PostActions } from "./post-actions";
import { CommentSection } from "./comment-section";
import { cn } from "@/lib/utils";

export function PollPost({ post }: { post: PollPostData }) {
  const { user } = useSession();
  const [options, setOptions] = React.useState(post.options);
  const [totalVotes, setTotalVotes] = React.useState(post.totalVotes);
  const [votedId, setVotedId] = React.useState<string | null>(null);

  const [liked, setLiked] = React.useState(!!post.liked);
  const [reaction, setReaction] = React.useState<ReactionType>("like");
  const [likeCount, setLikeCount] = React.useState(post.likes);
  const [bookmarked, setBookmarked] = React.useState(!!post.bookmarked);
  const [commentsOpen, setCommentsOpen] = React.useState(false);
  const [comments, setComments] = React.useState(post.comments);

  function vote(optionId: string) {
    if (votedId) return;
    setVotedId(optionId);
    setOptions((prev) =>
      prev.map((o) => (o.id === optionId ? { ...o, votes: o.votes + 1 } : o))
    );
    setTotalVotes((v) => v + 1);
  }

  function handleReaction(next: ReactionType) {
    if (liked && next === reaction) {
      setLiked(false);
      setLikeCount((c) => c - 1);
    } else {
      if (!liked) setLikeCount((c) => c + 1);
      setLiked(true);
      setReaction(next);
    }
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {post.caption && (
        <p className="px-4 pb-2 text-sm leading-relaxed">{post.caption}</p>
      )}

      <div className="px-4 pb-2">
        <p className="text-base font-semibold">{post.question}</p>

        <div className="mt-3 space-y-2">
          {options.map((option) => {
            const pct = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
            const isVoted = votedId === option.id;
            const showResults = !!votedId;
            return (
              <button
                key={option.id}
                onClick={() => vote(option.id)}
                disabled={!!votedId}
                className={cn(
                  "relative w-full overflow-hidden rounded-xl border px-4 py-2.5 text-left text-sm transition-colors",
                  showResults
                    ? "border-border"
                    : "border-border hover:border-brand hover:bg-brand/5",
                  isVoted && "border-brand"
                )}
              >
                {showResults && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={cn(
                      "absolute inset-y-0 left-0 -z-0",
                      isVoted ? "bg-brand/15" : "bg-muted"
                    )}
                  />
                )}
                <span className="relative z-10 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 font-medium">
                    {isVoted && <Check className="size-3.5 text-brand" />}
                    {option.label}
                  </span>
                  {showResults && (
                    <span className="text-xs font-semibold text-muted-foreground">
                      {pct}%
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
          <span>{totalVotes.toLocaleString()} votes</span>
          {post.endsAt && (
            <span className="flex items-center gap-1">
              <Clock className="size-3" />
              {post.endsAt}
            </span>
          )}
        </div>
      </div>

      <div className="p-2">
        <PostActions
          liked={liked}
          reaction={reaction}
          likeCount={likeCount}
          commentCount={comments.length}
          shareCount={post.shares}
          bookmarked={bookmarked}
          onToggleLike={handleReaction}
          onToggleBookmark={() => setBookmarked((b) => !b)}
          onToggleComments={() => setCommentsOpen((o) => !o)}
        />
      </div>

      {commentsOpen && (
        <CommentSection
          comments={comments}
          currentUser={user}
          onAddComment={(comment) => setComments((c) => [...c, comment])}
        />
      )}
    </article>
  );
}
