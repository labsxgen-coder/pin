import { UserCircle } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function ProfilePage() {
  return (
    <ComingSoon
      icon={<UserCircle className="size-7" />}
      title="Your Profile"
      description="A Behance + LinkedIn style profile with pinned projects, skills, experience, and achievements is coming soon."
    />
  );
}
