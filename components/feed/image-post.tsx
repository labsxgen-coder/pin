"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ImagePostData, ReactionType } from "@/lib/types";
import { useSession } from "@/lib/session";
import { PostHeader } from "./post-header";
import { PostActions } from "./post-actions";
import { CommentSection } from "./comment-section";
import { cn } from "@/lib/utils";

export function ImagePost({ post }: { post: ImagePostData }) {
  const { user } = useSession();
  const [index, setIndex] = React.useState(0);
  const [liked, setLiked] = React.useState(!!post.liked);
  const [reaction, setReaction] = React.useState<ReactionType>("like");
  const [likeCount, setLikeCount] = React.useState(post.likes);
  const [bookmarked, setBookmarked] = React.useState(!!post.bookmarked);
  const [commentsOpen, setCommentsOpen] = React.useState(false);
  const [comments, setComments] = React.useState(post.comments);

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
        <p className="px-4 pb-3 text-sm leading-relaxed">{post.caption}</p>
      )}

      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            <Image
              src={post.images[index]}
              alt={post.caption ?? "Post image"}
              fill
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {post.images.length > 1 && (
          <>
            <button
              onClick={() =>
                setIndex((i) => (i === 0 ? post.images.length - 1 : i - 1))
              }
              className="absolute left-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 backdrop-blur transition-transform hover:scale-105"
              aria-label="Previous image"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              onClick={() =>
                setIndex((i) => (i === post.images.length - 1 ? 0 : i + 1))
              }
              className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 backdrop-blur transition-transform hover:scale-105"
              aria-label="Next image"
            >
              <ChevronRight className="size-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {post.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index ? "w-5 bg-white" : "w-1.5 bg-white/50"
                  )}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-4 pt-3">
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs font-medium text-brand">
              #{tag}
            </span>
          ))}
        </div>
      )}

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
