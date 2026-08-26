"use client";

import { useCallback, useRef, useState } from "react";

export interface ToastMsg {
  title: string;
  body?: string;
  variant?: "success" | "warn" | "error";
}

// Glass toast with a coloured left rule (design-system Toast), plus a tiny
// hook to fire-and-fade one from any admin screen.
export function useToast() {
  const [toast, setToast] = useState<ToastMsg | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fire = useCallback((t: ToastMsg) => {
    setToast(t);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  return { toast, fire };
}

export function ToastView({ toast }: { toast: ToastMsg | null }) {
  if (!toast) return null;
  const rule = {
    success: "var(--state-live)",
    warn: "var(--state-draft)",
    error: "var(--state-danger)",
  }[toast.variant ?? "success"];
  return (
    <div className="fixed bottom-6 right-6 z-[80]">
      <div
        role="status"
        className="bg-page flex max-w-[360px] items-center gap-2.5 rounded-md border border-hairline px-4 py-3 text-[0.88rem] text-fg shadow-card-hover"
        style={{ borderLeft: `3px solid ${rule}` }}
      >
        <span className="font-semibold">{toast.title}</span>
        {toast.body && <span className="text-fg-45">{toast.body}</span>}
      </div>
    </div>
  );
}
