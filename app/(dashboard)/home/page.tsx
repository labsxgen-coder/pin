"use client";

import { ComposerTrigger } from "@/components/feed/composer-trigger";
import { PostFeed } from "@/components/feed/post-feed";
import { RightRail } from "@/components/feed/right-rail";
import { useAppData } from "@/lib/app-data";

export default function HomePage() {
  const { posts } = useAppData();

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_320px]">
      <div className="min-w-0 max-w-2xl space-y-5 justify-self-center lg:justify-self-stretch">
        <ComposerTrigger />
        <PostFeed posts={posts} />
      </div>
      <div className="hidden lg:block">
        <RightRail />
      </div>
    </div>
  );
}
