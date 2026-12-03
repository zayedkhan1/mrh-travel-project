import Image from "next/image";
import Link from "next/link";
import { imageConfig } from "@/config/images";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showTagline = false,
  className,
}: BrandLogoProps) {
  if (imageConfig.logo.customLogoSrc) {
    return (
      <Link href="/" className={cn("inline-flex items-center gap-3", className)}>
        <Image
          src={imageConfig.logo.customLogoSrc}
          alt={imageConfig.logo.alt}
          width={180}
          height={48}
          className="h-10 w-auto object-contain"
          priority
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={cn("group inline-flex flex-col leading-none", className)}
      aria-label={`${siteConfig.companyName} — Home`}
    >
      <span className="flex items-baseline gap-1.5">
        <span
          className={cn(
            "text-xl font-extrabold tracking-tight sm:text-2xl",
            variant === "light" ? "text-white" : "text-navy"
          )}
        >
          MRH
        </span>
        <span className="text-base font-bold tracking-wide text-gold sm:text-lg">
          GLOBAL TRAVEL
        </span>
      </span>
      {showTagline ? (
        <span
          className={cn(
            "mt-1 text-[11px] font-medium tracking-wide",
            variant === "light" ? "text-slate-300" : "text-slate-500"
          )}
        >
          {siteConfig.tagline}
        </span>
      ) : (
        <span
          className={cn(
            "mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em]",
            variant === "light" ? "text-slate-300" : "text-royal"
          )}
        >
          International Travel Consultancy
        </span>
      )}
    </Link>
  );
}
