import { Mark } from "@/components/brand/mark";
import { cn } from "@/lib/utils";

/**
 * The horizontal lockup (visual-identity/3-lockups) set in its own typefaces, so it stays sharp and follows the
 * theme: "Tech Craftsmen" in Source Serif 4 Bold at optical size 14 with -0.01em tracking, "COMPANY" in Inter
 * Semibold at about a third of its size, tracked 0.32em, as the lockup files draw them.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 sm:gap-2.5", className)}>
      <Mark className="h-8 w-auto sm:h-9" />
      <span className="flex flex-col leading-none">
        <span
          className="font-heading text-[1.1rem] font-bold sm:text-[1.3rem] tracking-[-0.01em] whitespace-nowrap"
          style={{ fontVariationSettings: '"opsz" 14' }}
        >
          Tech Craftsmen
        </span>
        <span className="mt-1 pl-px text-[0.45rem] font-semibold tracking-[0.32em] sm:text-[0.5rem]">COMPANY</span>
      </span>
    </span>
  );
}
