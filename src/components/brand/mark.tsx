import { cn } from "@/lib/utils";

/**
 * The (T) mark, from visual-identity/1-mark/TCC-mark-black.svg, drawn in the text's colour so it follows the theme.
 * Decorative by default: give it a title where it stands alone.
 */
export function Mark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="6 16 188 168"
      fill="currentColor"
      className={cn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M57 28C30 50 18 76 18 100C18 124 30 150 57 172L62 165C44 146 37 124 37 100C37 76 44 54 62 35Z" />
      <path d="M143 28C170 50 182 76 182 100C182 124 170 150 143 172L138 165C156 146 163 124 163 100C163 76 156 54 138 35Z" />
      <path d="M60 56H140V86H136C134 76 128 72 118 72H109V132C109 138 112 140 120 141V144H80V141C88 140 91 138 91 132V72H82C72 72 66 76 64 86H60Z" />
    </svg>
  );
}
