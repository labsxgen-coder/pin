import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoMark({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span
      className={cn(
        "relative inline-block size-8 shrink-0",
        inverted && "rounded-[28%] shadow-[0_0_0_2px_rgba(255,255,255,0.35)]",
        className
      )}
    >
      <Image
        src="/logo-icon.png"
        alt="Picend"
        fill
        sizes="32px"
        className="object-contain"
        priority
      />
    </span>
  );
}

export function Logo({
  className,
  iconClassName,
  showWordmark = true,
  inverted = false,
}: {
  className?: string;
  iconClassName?: string;
  showWordmark?: boolean;
  inverted?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2",
        inverted && "text-white",
        className
      )}
    >
      <LogoMark className={iconClassName} inverted={inverted} />
      {showWordmark && (
        <span className="text-xl font-extrabold tracking-tight">Picend</span>
      )}
    </span>
  );
}
