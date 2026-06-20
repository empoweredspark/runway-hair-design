import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          {align === "center" && <span className="gold-divider w-8" />}
          <p
            className={cn(
              "text-xs font-semibold tracking-[0.25em] uppercase",
              light ? "text-gold-light" : "text-gold-dark"
            )}
          >
            {eyebrow}
          </p>
          {align === "center" && <span className="gold-divider w-8" />}
        </div>
      )}
      <h2
        className={cn(
          "font-heading text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl",
          light ? "text-primary-foreground" : "text-brand-purple"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            light ? "text-primary-foreground/80" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}