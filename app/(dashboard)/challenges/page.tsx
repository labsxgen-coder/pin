import { Trophy } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function ChallengesPage() {
  return (
    <ComingSoon
      icon={<Trophy className="size-7" />}
      title="Challenges"
      description="Creative challenges and community events to sharpen your craft and get discovered."
    />
  );
}
