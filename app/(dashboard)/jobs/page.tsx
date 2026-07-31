import { Briefcase } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function JobsPage() {
  return (
    <ComingSoon
      icon={<Briefcase className="size-7" />}
      title="Jobs"
      description="Explore freelance gigs, full-time roles, and project collaborations tailored to your skills."
    />
  );
}
