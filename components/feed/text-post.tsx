"use client";

import * as React from "react";
import type { TextPostData, ReactionType } from "@/lib/types";
import { useSession } from "@/lib/session";
import { PostHeader } from "./post-header";
import { PostActions } from "./post-actions";
import { CommentSection } from "./comment-section";

function RichText({ content }: { content: string }) {
  const parts = content.split(/(\s+)/);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("#") && part.length > 1) {
          return (
            <span key={i} className="font-medium text-brand">
              {part}
            </span>
          );
        }
        if (part.startsWith("@") && part.length > 1) {
          return (
            <span key={i} className="font-medium text-brand">
              {part}
            </span>
          );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
}

export function TextPost({ post }: { post: TextPostData }) {
  const { user } = useSession();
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
      <p className="whitespace-pre-line px-4 pb-4 text-[15px] leading-relaxed">
        <RichText content={post.content} />
      </p>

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
