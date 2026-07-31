import Link from "next/link";
import { Logo } from "@/components/logo";
import {
  GithubIcon,
  XSocialIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/social-icons";

const columns = [
  {
    title: "Product",
    links: ["Features", "Discover", "Communities", "Jobs"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Help Center", "Guidelines", "Creators"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Cookies"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Socialize Your Creativity. The unified home for creative
              professionals and students.
            </p>
            <div className="mt-5 flex gap-3 text-muted-foreground">
              <XSocialIcon className="size-4 cursor-pointer hover:text-foreground" />
              <InstagramIcon className="size-4 cursor-pointer hover:text-foreground" />
              <LinkedinIcon className="size-4 cursor-pointer hover:text-foreground" />
              <GithubIcon className="size-4 cursor-pointer hover:text-foreground" />
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold">{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Picend. All rights reserved.</p>
          <p>Made for creators, everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
