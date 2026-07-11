"use client";

import { Icon } from "@/components/ui/Icon";

// Theme toggle — flips data-theme and persists. Which glyph shows is pure
// CSS (.ic-moon / .ic-sun in globals.css), so no hydration mismatch.
export function ThemeToggle({ className = "icobtn" }: { className?: string }) {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return (
    <button type="button" className={className} aria-label="Toggle theme" title="Toggle theme" onClick={toggle}>
      <Icon name="moon" size={18} className="ic-moon" />
      <Icon name="sun" size={18} className="ic-sun" />
    </button>
  );
}
