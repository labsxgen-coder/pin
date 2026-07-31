import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      username: string;
      profession: string | null;
      country: string | null;
    } & DefaultSession["user"];
  }

  interface User {
    username?: string;
    profession?: string | null;
    country?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    username?: string | null;
    profession?: string | null;
    country?: string | null;
  }
}
