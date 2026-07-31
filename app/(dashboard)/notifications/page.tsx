import { Bell } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function NotificationsPage() {
  return (
    <ComingSoon
      icon={<Bell className="size-7" />}
      title="Notifications"
      description="Real-time notifications for likes, comments, follows, mentions, and project appreciation."
    />
  );
}
