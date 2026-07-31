"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Layers } from "lucide-react";
import type { ProjectPostData, ReactionType } from "@/lib/types";
import { useSession } from "@/lib/session";
import { PostHeader } from "./post-header";
import { PostActions } from "./post-actions";
import { CommentSection } from "./comment-section";
import { Badge } from "@/components/ui/badge";

export function ProjectPost({ post }: { post: ProjectPostData }) {
  const { project } = post;
  const { user } = useSession();
  const [liked, setLiked] = React.useState(!!post.liked);
  const [reaction, setReaction] = React.useState<ReactionType>("fire");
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

      <Link
        href={`/project/${project.slug}`}
        className="group relative block aspect-[16/10] w-full overflow-hidden bg-muted"
      >
        <Image
          src={project.cover}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <Badge className="absolute left-3 top-3 gap-1 border-none bg-black/60 text-white backdrop-blur">
          <Layers className="size-3" />
          Creative Project
        </Badge>
        <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-lg font-bold text-white">{project.title}</p>
          <p className="text-sm text-white/80">{project.category}</p>
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/project/${project.slug}`} className="hover:underline">
          <p className="text-base font-semibold">{project.title}</p>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="secondary" className="rounded-full">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
          <Eye className="size-3.5" />
          {project.views.toLocaleString()} views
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
