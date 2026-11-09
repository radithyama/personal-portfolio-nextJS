"use client"

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copyEmail} className={buttonVariants({ variant: "secondary" })}>
      {copied ? <Check className="text-emerald-600" /> : <Copy />}
      <span aria-live="polite">{copied ? "Copied" : "Copy email address"}</span>
    </button>
  );
}
