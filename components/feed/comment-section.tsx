"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Send } from "lucide-react";
import type { Comment, Creator } from "@/lib/types";
import { Input } from "@/components/ui/input";

function CommentItem({ comment }: { comment: Comment }) {
  return (
    <div className="flex gap-2.5">
      <Image
        src={comment.author.avatar}
        alt={comment.author.name}
        width={28}
        height={28}
        className="size-7 shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="w-fit max-w-full rounded-2xl bg-accent px-3 py-2">
          <p className="text-xs font-semibold">{comment.author.name}</p>
          <p className="text-sm text-foreground/90">{comment.content}</p>
        </div>
        <div className="mt-1 flex items-center gap-3 px-1 text-xs text-muted-foreground">
          <span>{comment.createdAt}</span>
          <button className="font-medium hover:text-foreground">Like</button>
          <button className="font-medium hover:text-foreground">Reply</button>
        </div>
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-3 space-y-3 border-l border-border pl-4">
            {comment.replies.map((reply) => (
              <CommentItem key={reply.id} comment={reply} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function CommentSection({
  comments,
  currentUser,
  onAddComment,
}: {
  comments: Comment[];
  currentUser: Creator | null;
  onAddComment: (comment: Comment) => void;
}) {
  const [value, setValue] = React.useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim() || !currentUser) return;
    onAddComment({
      id: `local-${Date.now()}`,
      author: currentUser,
      content: value.trim(),
      createdAt: "just now",
    });
    setValue("");
  }

  return (
    <div className="space-y-4 border-t border-border p-4">
      {comments.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No comments yet. Be the first to share your thoughts.
        </p>
      )}
      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} />
      ))}

      {currentUser ? (
        <form onSubmit={submit} className="flex items-center gap-2.5">
          <Image
            src={currentUser.avatar}
            alt={currentUser.name}
            width={28}
            height={28}
            className="size-7 shrink-0 rounded-full object-cover"
          />
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Write a comment..."
            className="rounded-full"
          />
          <button
            type="submit"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-brand transition-colors hover:bg-brand/10 disabled:opacity-40"
            disabled={!value.trim()}
          >
            <Send className="size-4" />
          </button>
        </form>
      ) : (
        <p className="text-sm text-muted-foreground">
          <Link href="/login" className="font-medium text-brand hover:underline">
            Log in
          </Link>{" "}
          to join the conversation.
        </p>
      )}
    </div>
  );
}
