"use client";

import Link from "next/link";
import { Globe, Terminal } from "lucide-react";
import { usePlatformMode } from "@/components/PlatformModeProvider";

export function ModeBar() {
  const { mode, isHosted, apiOnline, loading } = usePlatformMode();

  if (loading) return null;

  if (mode === "live") {
    return (
      <div className="border-b border-neon-green/30 bg-neon-green/5 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-neon-green" />
            <span className="text-sm font-mono text-neon-green font-semibold">LIVE MODE</span>
            <span className="text-xs text-muted hidden sm:inline">
              — API connected. Benchmark your agent for real.
            </span>
          </div>
          <div className="flex gap-2">
            <Link href="/live/" className="text-xs font-mono text-neon-green hover:underline">
              Live hub
            </Link>
            <Link href="/run/" className="btn-primary text-xs py-1 px-3">
              Launch Pad →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border-b border-neon-cyan/30 bg-neon-cyan/5 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-neon-cyan" />
          <span className="text-sm font-mono text-neon-cyan font-semibold">ONLINE MODE</span>
          <span className="text-xs text-muted hidden sm:inline">
            — Mock demos & sample results only.{isHosted ? " No real agent testing on this site." : " Start the API for Live Mode."}
          </span>
        </div>
        <div className="flex gap-2">
          <Link href="/online/" className="text-xs font-mono text-neon-cyan hover:underline">
            Explore online
          </Link>
          <Link href="/live/" className="btn-primary text-xs py-1 px-3">
            Switch to Live Mode →
          </Link>
        </div>
      </div>
    </div>
  );
}
