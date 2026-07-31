import { prisma } from "@/lib/prisma";

export function slugifyUsername(input: string) {
  const base = input
    .toLowerCase()
    .split("@")[0]
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 20);
  return base || "creator";
}

export async function uniqueUsername(seed: string) {
  const base = slugifyUsername(seed);
  let candidate = base;
  let suffix = 0;
  while (await prisma.user.findUnique({ where: { username: candidate } })) {
    suffix += 1;
    candidate = `${base}${suffix}`;
  }
  return candidate;
}
