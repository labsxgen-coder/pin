import { Settings } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function SettingsPage() {
  return (
    <ComingSoon
      icon={<Settings className="size-7" />}
      title="Settings"
      description="Manage your account, privacy, notifications, and connected apps."
    />
  );
}
