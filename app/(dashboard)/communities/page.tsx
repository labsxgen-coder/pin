import { Users } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function CommunitiesPage() {
  return (
    <ComingSoon
      icon={<Users className="size-7" />}
      title="Communities"
      description="Create and join communities like UI Design, Photography, or AI Artists — with posts, members, and moderators."
    />
  );
}
