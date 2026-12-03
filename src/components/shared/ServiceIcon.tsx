import {
  Briefcase,
  Globe,
  GraduationCap,
  Plane,
  type LucideProps,
} from "lucide-react";
import type { ServiceIconKey } from "@/types";
import { cn } from "@/lib/utils";

function KaabaIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-6", className)}
      aria-hidden="true"
    >
      {/* Kaaba structure */}
      <path d="M5 7.5L12 4.5L19 7.5V17.5L12 20.5L5 17.5V7.5Z" />
      <path d="M5 7.5L12 10.5L19 7.5" />
      <path d="M12 10.5V20.5" />
      {/* Kiswah band */}
      <path d="M5 10.2L12 13.2L19 10.2" />
      {/* Door accent */}
      <path d="M15.2 14.2V17.5" />
    </svg>
  );
}

function PassportIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-6", className)}
      aria-hidden="true"
    >
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <circle cx="12" cy="10.5" r="3" />
      <path d="M9.5 10.5H14.5" />
      <path d="M12 7.5C12.9 8.7 12.9 12.3 12 13.5" />
      <path d="M8.5 17H15.5" />
    </svg>
  );
}

interface ServiceIconProps extends LucideProps {
  name: ServiceIconKey;
}

export function ServiceIcon({ name, className, ...props }: ServiceIconProps) {
  switch (name) {
    case "kaaba":
      return <KaabaIcon className={className} />;
    case "graduation-cap":
      return <GraduationCap className={cn("h-6 w-6", className)} {...props} />;
    case "globe":
      return <Globe className={cn("h-6 w-6", className)} {...props} />;
    case "briefcase":
      return <Briefcase className={cn("h-6 w-6", className)} {...props} />;
    case "plane":
      return <Plane className={cn("h-6 w-6", className)} {...props} />;
    case "passport":
      return <PassportIcon className={className} />;
    default:
      return <Globe className={cn("h-6 w-6", className)} {...props} />;
  }
}
