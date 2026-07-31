import type { LucideIcon } from "lucide-react";
import {
  Home,
  Compass,
  Layers,
  Users,
  MessageCircle,
  Bell,
  Trophy,
  Briefcase,
  Bookmark,
  User,
  Settings,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
}

export const navItems: NavItem[] = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/creative-feed", label: "Creative Feed", icon: Layers },
  { href: "/communities", label: "Communities", icon: Users },
  { href: "/messages", label: "Messages", icon: MessageCircle, badge: 3 },
  { href: "/notifications", label: "Notifications", icon: Bell, badge: 5 },
  { href: "/challenges", label: "Challenges", icon: Trophy },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];
