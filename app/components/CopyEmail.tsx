"use client";

import { useState } from "react";

/** The footer's Email link: copies my address instead of opening a mail app, like the one on Contact. The cursor says so, or the link itself on touch screens */
export default function CopyEmail({ email, className }: { email: string; className: string }) {
  const [copied, setCopied] = useState(false);
  const copy = (e: React.MouseEvent) => {
    if (!navigator.clipboard) return;
    e.preventDefault();
    navigator.clipboard.writeText(email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };
  return (
    <a href={`mailto:${email}`} onClick={copy} data-cursor={copied ? "Copied!" : "Copy"} className={`relative ${className}`}>
      <span className={copied ? "opacity-0 [.custom-cursor_&]:opacity-100" : ""}>Email</span>
      <span aria-live="polite" className="absolute left-0 text-[#7EC8E3] [.custom-cursor_&]:sr-only">{copied && "Copied"}</span>
    </a>
  );
}
