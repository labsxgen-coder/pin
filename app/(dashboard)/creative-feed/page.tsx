import { Layers } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function CreativeFeedPage() {
  return (
    <ComingSoon
      icon={<Layers className="size-7" />}
      title="Creative Feed"
      description="A dedicated feed of Behance-style creative projects, filtered by category, tool, and craft."
    />
  );
}
