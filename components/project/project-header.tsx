"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/session";

export function ProjectHeader() {
  const { isAuthenticated, user } = useSession();

  return (
    <header className="glass sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border px-4 sm:px-6">
      <Link
        href={isAuthenticated ? "/home" : "/"}
        className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        <span className="hidden sm:inline">Back</span>
      </Link>
      <div className="h-5 w-px bg-border" />
      <Link href="/">
        <Logo />
      </Link>

      <div className="ml-auto flex items-center gap-2">
        {isAuthenticated && user ? (
          <Image
            src={user.avatar}
            alt={user.name}
            width={32}
            height={32}
            className="size-8 rounded-full object-cover"
          />
        ) : (
          <>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Log in</Link>
            </Button>
            <Button size="sm" asChild className="rounded-full">
              <Link href="/signup">Join Now</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  );
}
