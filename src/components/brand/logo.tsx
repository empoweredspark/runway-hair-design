import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  asLink?: boolean;
  variant?: "default" | "light";
}

const sizeStyles = {
  sm: {
    runway: "text-xs tracking-[0.3em]",
    subtitle: "text-[0.5rem] tracking-[0.35em]",
  },
  md: {
    runway: "text-sm sm:text-base tracking-[0.32em]",
    subtitle: "text-[0.55rem] sm:text-[0.6rem] tracking-[0.38em]",
  },
  lg: {
    runway: "text-base sm:text-lg tracking-[0.34em]",
    subtitle: "text-[0.6rem] sm:text-[0.65rem] tracking-[0.4em]",
  },
};

export function Logo({
  className,
  size = "md",
  asLink = true,
  variant = "default",
}: LogoProps) {
  const styles = sizeStyles[size];
  const isLight = variant === "light";

  const content = (
    <div className={cn("flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-heading font-semibold uppercase",
          styles.runway,
          isLight
            ? "bg-gradient-to-r from-gold-light via-gold to-gold-dark bg-clip-text text-transparent"
            : "brand-gradient-text"
        )}
      >
        Runway
      </span>
      <span
        className={cn(
          "mt-1 font-heading font-medium uppercase",
          styles.subtitle,
          isLight ? "text-gold-light" : "text-gold"
        )}
      >
        Hair Design
      </span>
    </div>
  );

  if (!asLink) return content;

  return (
    <Link href="/" className="group transition-opacity hover:opacity-90">
      {content}
    </Link>
  );
}