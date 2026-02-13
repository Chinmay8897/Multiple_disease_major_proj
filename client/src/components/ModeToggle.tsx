import * as React from "react";
import { Moon, SunMedium } from "lucide-react";
import { Button } from "@/components/ui/button";

function getInitialTheme(): "dark" | "light" {
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;
  return "dark"; // default to dark theme
}

export function ModeToggle() {
  const [theme, setTheme] = React.useState<"dark" | "light">(() =>
    typeof window === "undefined" ? "dark" : getInitialTheme(),
  );

  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      className="h-8 w-8 rounded-lg border border-border/50 bg-secondary/50 hover:bg-secondary hover:shadow-sm transition-all"
      aria-label="Toggle theme"
      data-testid="toggle-theme"
    >
      {theme === "dark" ? (
        <Moon className="h-4 w-4 text-primary" />
      ) : (
        <SunMedium className="h-4 w-4 text-foreground" />
      )}
    </Button>
  );
}
