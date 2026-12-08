/** Where the visitor's choice is kept: "light" or "dark". Without one, the site follows the system's theme. */
export const THEME_STORAGE_KEY = "theme";

/**
 * Sets <html>'s "dark" class before the first paint, so a dark page never flashes white. It runs inline in <head>,
 * before React; it also follows the system's theme when it changes, until the visitor picks one with the toggle.
 */
const script = `(() => {
  const key = ${JSON.stringify(THEME_STORAGE_KEY)};
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let chosen = null;
    try { chosen = localStorage.getItem(key); } catch {}
    const dark = chosen ? chosen === "dark" : system.matches;
    document.documentElement.classList.toggle("dark", dark);
  };
  apply();
  system.addEventListener("change", apply);
})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
