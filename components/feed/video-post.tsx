"use client";

import * as React from "react";
import Image from "next/image";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { VideoPostData, ReactionType } from "@/lib/types";
import { useSession } from "@/lib/session";
import { PostHeader } from "./post-header";
import { PostActions } from "./post-actions";
import { CommentSection } from "./comment-section";
import { cn } from "@/lib/utils";

export function VideoPost({ post }: { post: VideoPostData }) {
  const { user } = useSession();
  const hasRealVideo = !!post.video;
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = React.useState(false);
  const [muted, setMuted] = React.useState(true);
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

  function togglePlay() {
    if (hasRealVideo && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    } else {
      setPlaying((p) => !p);
    }
  }

  function toggleMute() {
    if (hasRealVideo && videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setMuted(videoRef.current.muted);
    } else {
      setMuted((m) => !m);
    }
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {post.caption && (
        <p className="px-4 pb-3 text-sm leading-relaxed">{post.caption}</p>
      )}

      <div
        className={cn(
          "group relative w-full overflow-hidden bg-black",
          post.orientation === "vertical" ? "aspect-9/16 max-h-[560px]" : "aspect-video"
        )}
      >
        {hasRealVideo ? (
          <video
            ref={videoRef}
            src={post.video}
            poster={post.poster}
            muted={muted}
            playsInline
            loop
            className="size-full object-cover"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onClick={togglePlay}
          />
        ) : (
          <Image
            src={post.poster}
            alt={post.caption ?? "Video post"}
            fill
            className={cn(
              "object-cover transition-transform duration-700",
              playing && "scale-105"
            )}
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25" />

        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center"
          aria-label={playing ? "Pause video" : "Play video"}
        >
          <span
            className={cn(
              "flex size-14 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-all hover:scale-105",
              playing && "opacity-0 group-hover:opacity-100"
            )}
          >
            {playing ? (
              <Pause className="size-6 fill-current" />
            ) : (
              <Play className="ml-0.5 size-6 fill-current" />
            )}
          </span>
        </button>

        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <button
            onClick={toggleMute}
            className="flex size-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition-colors hover:bg-black/70"
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? (
              <VolumeX className="size-4" />
            ) : (
              <Volume2 className="size-4" />
            )}
          </button>
        </div>

        {playing && !hasRealVideo && (
          <div className="absolute bottom-0 left-0 h-1 w-2/3 bg-brand" />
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
