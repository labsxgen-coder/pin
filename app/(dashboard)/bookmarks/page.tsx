import { Bookmark } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function BookmarksPage() {
  return (
    <ComingSoon
      icon={<Bookmark className="size-7" />}
      title="Bookmarks"
      description="Save projects, posts, and videos into collections to revisit later."
    />
  );
}
