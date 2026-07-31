import type { Comment } from "@/lib/types";
import { creators } from "./creators";

let counter = 0;
function nextId(prefix: string) {
  counter += 1;
  return `${prefix}-${counter}`;
}

export function makeComment(
  authorIndex: number,
  content: string,
  createdAt: string,
  replies: Comment[] = []
): Comment {
  return {
    id: nextId("c"),
    author: creators[authorIndex % creators.length],
    content,
    createdAt,
    replies,
  };
}

export const sampleComments: Comment[] = [
  makeComment(3, "The color system here is unreal. Saved for reference 🔥", "2h ago", [
    makeComment(1, "Agreed — the gradient work especially.", "1h ago"),
  ]),
  makeComment(5, "This is exactly the direction I was trying to explain to my team. Mind if I share internally?", "5h ago"),
  makeComment(7, "Typography choices are so confident. Love the restraint.", "1d ago"),
];
