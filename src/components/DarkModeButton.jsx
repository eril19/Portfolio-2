import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export const DarkModeButton = () => {
  const { dark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className="p-2.5 rounded-full glass hover:bg-primary/15 text-foreground hover:text-primary transition-all duration-300 cursor-pointer flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {dark ? (
        <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-highlight transition-transform duration-300 hover:rotate-45" />
      ) : (
        <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-primary transition-transform duration-300 hover:-rotate-12" />
      )}
    </button>
  );
};
