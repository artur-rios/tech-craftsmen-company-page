"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { THEME_STORAGE_KEY } from "@/components/theme/theme-script";

interface ThemeToggleProps {
  label: string;
  className?: string;
}

/** Flips the theme and remembers the choice. The icon follows the "dark" class, so nothing waits for hydration. */
export function ThemeToggle({ label, className }: ThemeToggleProps) {
  function toggle() {
    const dark = !document.documentElement.classList.contains("dark");

    document.documentElement.classList.toggle("dark", dark);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      // Storage refused (a private window): the theme still changes for this page.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-md text-foreground-muted transition-colors hover:bg-background-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
        className,
      )}
    >
      <Moon className="size-4.5 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-4.5 dark:block" aria-hidden="true" />
    </button>
  );
}
