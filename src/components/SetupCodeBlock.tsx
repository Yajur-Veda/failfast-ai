"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "@/lib/api-client";

interface SetupCodeBlockProps {
  code: string;
  className?: string;
}

export function SetupCodeBlock({ code, className }: SetupCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={`relative group ${className ?? ""}`}>
      <pre className="font-mono text-xs sm:text-sm bg-surface-elevated p-4 rounded-lg overflow-x-auto text-neon-green leading-relaxed border border-border">
        <code>{code}</code>
      </pre>
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-2 rounded-md bg-surface/80 text-muted hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Copy code"
      >
        {copied ? <Check className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
}
