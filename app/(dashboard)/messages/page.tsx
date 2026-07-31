import { MessageCircle } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function MessagesPage() {
  return (
    <ComingSoon
      icon={<MessageCircle className="size-7" />}
      title="Messages"
      description="Real-time chat with images, files, video, typing indicators, and read receipts is coming soon."
    />
  );
}
