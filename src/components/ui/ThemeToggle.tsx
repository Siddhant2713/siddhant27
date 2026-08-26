"use client";

import { Icon } from "@/components/ui/Icon";

// Theme toggle — flips the dark class and persists. Which glyph shows is pure
// CSS (.ic-moon / .ic-sun in globals.css), so there is no hydration mismatch.
export function ThemeToggle({
  className = "icobtn",
  size,
}: {
  className?: string;
  /** Overrides the class's own box — omit to let the class size it. */
  size?: number;
}) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return (
    <button
      type="button"
      className={`${className} focus-ring`}
      style={size ? { width: size, height: size } : undefined}
      aria-label="Toggle theme"
      title="Toggle theme"
      onClick={toggle}
    >
      <span className="icon-swap">
        <Icon name="moon" size={16} className="ic-moon" />
        <Icon name="sun" size={16} className="ic-sun" />
      </span>
    </button>
  );
}
