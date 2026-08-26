"use client";

import { useState, useTransition } from "react";
import { subscribe } from "@/app/actions";

// Newsletter capture (footer strip + post CTA). Writes to the subscribers
// table; provider integration is Phase 4.
export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");
  const [pending, startTransition] = useTransition();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    startTransition(async () => {
      const res = await subscribe(email);
      setState(res.ok ? "ok" : "error");
      if (res.ok) setEmail("");
    });
  };

  if (state === "ok") {
    return (
      <p className="m-0 font-mono text-[0.8125rem]" style={{ color: "var(--state-live)" }}>
        ✓ you&apos;re on the list.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`flex gap-2 ${compact ? "" : "max-w-[420px]"}`.trim()}>
      <input
        className="field-in min-w-0 flex-1"
        type="email"
        required
        placeholder="you@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-label="email address"
      />
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? "…" : "subscribe"}
      </button>
      {state === "error" && (
        <span className="self-center font-mono text-[0.75rem]" style={{ color: "var(--state-danger)" }}>
          didn&apos;t work — try again?
        </span>
      )}
    </form>
  );
}
