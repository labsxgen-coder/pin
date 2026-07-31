import { Compass } from "lucide-react";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export default function DiscoverPage() {
  return (
    <ComingSoon
      icon={<Compass className="size-7" />}
      title="Discover"
      description="A Pinterest-style masonry feed of trending creators, hashtags, and featured projects is on its way."
    />
  );
}
