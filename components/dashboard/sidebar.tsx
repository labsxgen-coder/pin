"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { Logo } from "@/components/logo";
import { Badge } from "@/components/ui/badge";
import { navItems } from "./nav-items";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <Link href="/home" onClick={onNavigate} className="px-2 pt-1">
        <Logo />
      </Link>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-brand/10 text-brand"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <item.icon className="size-[18px]" />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <Badge className="h-5 min-w-5 justify-center rounded-full bg-brand px-1.5 text-[11px] text-white">
                  {item.badge}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3">
        <button className="flex w-full items-center gap-2 rounded-xl border border-dashed border-brand/40 bg-brand/5 px-3 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand/10">
          <Sparkles className="size-4" />
          Picend AI
          <Badge variant="outline" className="ml-auto text-[10px]">
            Soon
          </Badge>
        </button>
        <ThemeToggle />
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-border lg:block">
      <SidebarContent />
    </aside>
  );
}
