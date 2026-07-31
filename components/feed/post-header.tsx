"use client";

import Image from "next/image";
import { BadgeCheck, MoreHorizontal } from "lucide-react";
import type { Creator } from "@/lib/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function PostHeader({
  author,
  createdAt,
}: {
  author: Creator;
  createdAt: string;
}) {
  return (
    <div className="flex items-center gap-3 p-4">
      <Image
        src={author.avatar}
        alt={author.name}
        width={40}
        height={40}
        className="size-10 shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1">
          <p className="truncate text-sm font-semibold">{author.name}</p>
          {author.verified && (
            <BadgeCheck className="size-3.5 shrink-0 text-brand" />
          )}
        </div>
        <p className="truncate text-xs text-muted-foreground">
          {author.profession} · {createdAt}
        </p>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="size-8 shrink-0">
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Not interested</DropdownMenuItem>
          <DropdownMenuItem>Mute {author.name}</DropdownMenuItem>
          <DropdownMenuItem variant="destructive">Report post</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
