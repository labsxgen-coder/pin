import Link from "next/link";
import Image from "next/image";
import { Logo } from "@/components/logo";
import { projects } from "@/lib/data/projects";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const showcase = projects.slice(0, 4);

  return (
    <div className="flex min-h-screen">
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-brand via-violet-600 to-indigo-800 p-10 text-white lg:flex">
        <div
          aria-hidden
          className="absolute -right-20 -top-20 size-96 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 -left-16 size-80 rounded-full bg-cyan-300/10 blur-3xl"
        />

        <Link href="/" className="relative z-10">
          <Logo inverted />
        </Link>

        <div className="relative z-10 grid grid-cols-2 gap-4">
          {showcase.map((project, i) => (
            <div
              key={project.id}
              className={
                "relative aspect-[4/3] overflow-hidden rounded-xl border border-white/20 shadow-2xl " +
                (i % 2 === 1 ? "translate-y-6" : "")
              }
            >
              <Image
                src={project.cover}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="relative z-10">
          <h2 className="text-3xl font-bold leading-tight text-balance">
            Socialize Your Creativity.
          </h2>
          <p className="mt-3 max-w-sm text-sm text-white/80">
            Join a global community of designers, developers, artists, and
            students building their creative careers together.
          </p>
        </div>
      </div>

      <div className="flex w-full flex-1 flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="mb-8 lg:hidden">
          <Link href="/">
            <Logo />
          </Link>
        </div>
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
