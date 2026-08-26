"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

// Primary button that reveals the email on hover and copies it on click.
// Width animates rather than the label swapping abruptly.
export function ContactButton({
  email,
  label = "Contact",
}: {
  email: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(done, () => {});
      return;
    }
    done();
  };

  return (
    <button
      type="button"
      className="btn btn-primary focus-ring"
      onClick={copy}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      aria-label={copied ? "Email copied" : open ? `Copy ${email}` : "Show email"}
      style={{ transition: "width var(--dur-layout) var(--ease-out-quint)" }}
    >
      <Icon name={open ? (copied ? "check" : "copy") : "mail"} size={16} />
      <span>{open ? email : label}</span>
    </button>
  );
}
