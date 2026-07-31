"use client";

import { motion } from "framer-motion";
import type { PostData } from "@/lib/types";
import { ImagePost } from "./image-post";
import { VideoPost } from "./video-post";
import { PollPost } from "./poll-post";
import { TextPost } from "./text-post";
import { ProjectPost } from "./project-post";

export function PostFeed({ posts }: { posts: PostData[] }) {
  return (
    <div className="space-y-5">
      {posts.map((post, i) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: Math.min(i, 5) * 0.05 }}
        >
          <PostRenderer post={post} />
        </motion.div>
      ))}
    </div>
  );
}

function PostRenderer({ post }: { post: PostData }) {
  switch (post.type) {
    case "image":
      return <ImagePost post={post} />;
    case "video":
      return <VideoPost post={post} />;
    case "poll":
      return <PollPost post={post} />;
    case "text":
      return <TextPost post={post} />;
    case "project":
      return <ProjectPost post={post} />;
  }
}
