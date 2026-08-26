"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

// Copy-email control (contact page + home contact strip).
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <div className="flex items-stretch overflow-hidden rounded-md border border-hairline-strong bg-page">
      <span className="flex items-center px-4 font-mono text-[0.95rem] text-fg">{email}</span>
      <button
        type="button"
        onClick={copy}
        className="flex cursor-pointer items-center gap-1.5 border-0 border-l border-hairline-strong px-[18px] font-mono text-[0.8125rem]"
        style={{ background: "var(--foreground)", color: "var(--background)" }}
      >
        <Icon name={copied ? "check" : "copy"} size={14} />
        {copied ? "copied" : "copy"}
      </button>
    </div>
  );
}

// Copy-link icon button for the article share row.
export function CopyLink() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <button type="button" className="icobtn" aria-label="Copy link" title="Copy link" onClick={copy}>
      <Icon name={copied ? "check" : "link"} size={16} />
    </button>
  );
}

// One delegated listener powers every [data-copy-code] button emitted by the
// MDX pipeline — keeps the MDX component map 100% server components, which
// is what lets the admin preview render the exact same tree (§7).
export function CodeCopyListener() {
  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-copy-code]");
      if (!btn) return;
      const wrap = btn.closest(".codewrap");
      const code = wrap?.querySelector("pre code, pre");
      if (!code) return;
      try {
        await navigator.clipboard.writeText((code as HTMLElement).innerText);
        btn.classList.add("copied");
        const label = btn.querySelector("[data-copy-label]");
        if (label) label.textContent = "copied ✓";
        setTimeout(() => {
          btn.classList.remove("copied");
          if (label) label.textContent = "copy";
        }, 1200);
      } catch {}
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
