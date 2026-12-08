import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  /** "h1" for a page's title, "h2" for a section's. */
  as?: "h1" | "h2";
  align?: "center" | "left";
  className?: string;
}

/** A title in the wordmark's serif over a thin rule, as the lockups set "COMPANY" under the name. */
export function SectionHeading({
  title,
  description,
  as: Heading = "h2",
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <Heading
        className={cn(
          "font-heading font-bold tracking-[-0.01em]",
          Heading === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl",
        )}
      >
        {title}
      </Heading>
      <div
        aria-hidden="true"
        className={cn("mt-5 h-px w-12 bg-foreground", align === "center" && "mx-auto")}
      />
      {description && (
        <p
          className={cn(
            "mt-5 text-foreground-muted",
            Heading === "h1" ? "text-lg" : "text-base",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
