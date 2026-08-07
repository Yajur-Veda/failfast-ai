"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, X } from "lucide-react";
import { checkApiHealth } from "@/lib/api-client";

export function ApiStatusBanner() {
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [isHosted, setIsHosted] = useState(false);

  useEffect(() => {
    setIsHosted(window.location.hostname.includes("github.io"));
    checkApiHealth().then(setApiOnline);
  }, []);

  if (dismissed || apiOnline === null || apiOnline === true) return null;

  return (
    <div className="border-b border-neon-yellow/30 bg-neon-yellow/10 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-neon-yellow shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground">
            {isHosted
              ? "You're on the demo site — real agent testing runs locally on your machine"
              : "Crash Test API is offline — start it to test your real agent"}
          </p>
          <p className="text-xs text-muted mt-1 font-mono">
            {isHosted
              ? "GitHub Pages shows the UI only. To crash test Cursor, Codex, or Claude Code in your terminal:"
              : "Run npm run dev:all in the project root, then refresh."}
          </p>
          {isHosted && (
            <ol className="text-xs text-muted font-mono mt-2 space-y-0.5 list-decimal list-inside">
              <li>Clone the repo and run <code className="text-neon-cyan">npm install && npm run dev:all</code></li>
              <li>Open <code className="text-neon-cyan">http://localhost:3000/run/</code></li>
              <li>Pick your agent, run the CLI in your project terminal</li>
            </ol>
          )}
          <div className="flex flex-wrap gap-2 mt-3">
            <Link href="/run/" className="btn-primary text-xs py-1.5 px-3">
              Open Launch Pad
            </Link>
            <Link href="/setup/" className="btn-ghost text-xs py-1.5 px-3">
              Setup guide
            </Link>
            <Link href="/crash-test/?demo=true" className="btn-ghost text-xs py-1.5 px-3">
              Watch demo instead
            </Link>
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="p-1 text-muted hover:text-foreground shrink-0"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
