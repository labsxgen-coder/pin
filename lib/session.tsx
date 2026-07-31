"use client";

import * as React from "react";
import {
  SessionProvider as NextAuthSessionProvider,
  useSession as useNextAuthSession,
  signOut as nextAuthSignOut,
} from "next-auth/react";
import type { Creator } from "@/lib/types";

interface SessionContextValue {
  user: Creator | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signOut: () => void;
}

const SessionContext = React.createContext<SessionContextValue | undefined>(
  undefined
);

function SessionBridge({ children }: { children: React.ReactNode }) {
  const { data, status } = useNextAuthSession();

  const value = React.useMemo<SessionContextValue>(() => {
    const sessionUser = data?.user;
    const user: Creator | null = sessionUser
      ? {
          id: sessionUser.id,
          name: sessionUser.name ?? sessionUser.username,
          username: sessionUser.username,
          profession: sessionUser.profession ?? "Creator",
          avatar: sessionUser.image ?? "https://i.pravatar.cc/300",
          followers: 0,
          following: 0,
          location: sessionUser.country ?? undefined,
        }
      : null;

    return {
      user,
      isAuthenticated: status === "authenticated",
      isLoading: status === "loading",
      signOut: () => nextAuthSignOut({ callbackUrl: "/" }),
    };
  }, [data, status]);

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextAuthSessionProvider>
      <SessionBridge>{children}</SessionBridge>
    </NextAuthSessionProvider>
  );
}

export function useSession() {
  const ctx = React.useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
