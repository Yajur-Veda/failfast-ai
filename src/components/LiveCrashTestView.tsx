"use client";

import { useEffect, useState } from "react";
import { useLiveCrashTest } from "@/lib/use-live-crash-test";
import { checkApiHealth } from "@/lib/api-client";
import type { Challenge } from "@/lib/types";
import Link from "next/link";
import { CrashLabVisualizer } from "@/components/CrashLabVisualizer";
import { TerminalFeed } from "@/components/TerminalFeed";
import { cn } from "@/lib/utils";

export function LiveCrashTestView({
  challengeId,
  challenge,
  agentName,
  repoUrl,
}: {
  challengeId: string;
  challenge: Challenge;
  agentName: string;
  repoUrl?: string;
}) {
  const [apiReady, setApiReady] = useState<boolean | null>(null);
  const { state, phase, runId, error, activities, start } = useLiveCrashTest({
    challengeId,
    agentName,
    repoUrl,
    autoStart: false,
  });

  useEffect(() => {
    checkApiHealth().then(setApiReady).catch(() => setApiReady(false));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="badge border-neon-red/30 text-neon-red">CRASH LAB</span>
          <span className="badge border-neon-cyan/30 text-neon-cyan">Live Mode</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-mono tracking-tight">AI AGENT CRASH LAB</h1>
      </div>

      {error && (
        <div className="glass-panel p-4 mb-6 border-neon-red/30 text-neon-red font-mono text-sm">
          {error}
          {apiReady === false && (
            <p className="text-muted mt-2 text-xs">
              Start the API: <code className="text-neon-cyan">npm run dev:all</code>
            </p>
          )}
        </div>
      )}

      <div className="glass-panel p-4 mb-6 grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-sm">
        <div>
          <span className="text-muted text-xs block">Agent</span>
          <span className="text-neon-green">{agentName}</span>
        </div>
        <div>
          <span className="text-muted text-xs block">Challenge</span>
          <span>{challenge.name}</span>
        </div>
        <div>
          <span className="text-muted text-xs block">Level</span>
          <span className="text-neon-cyan">{state.currentLevel || 0} / {challenge.levels}</span>
        </div>
        <div>
          <span className="text-muted text-xs block">Status</span>
          <span className={cn(
            phase === "running" && "text-neon-yellow",
            phase === "complete" && "text-neon-green",
            (phase === "setup" || phase === "error") && "text-muted"
          )}>
            {phase === "running" ? "UNDER TEST" : phase === "complete" ? "COMPLETE" : "READY"}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <CrashLabVisualizer
          agentName={agentName.toUpperCase()}
          currentLevel={Math.max(state.currentLevel, 1)}
          totalLevels={challenge.levels}
          systemStatus={state.systemStatus}
          isRunning={phase === "running"}
        />
        <TerminalFeed events={state.feed} className="min-h-[500px]" />
      </div>

      {phase === "setup" && (
        <div className="mt-6 text-center">
          <button onClick={start} className="btn-primary" disabled={apiReady === false}>
            💀 Start Live Crash Test
          </button>
        </div>
      )}

      {phase === "complete" && runId && (
        <div className="mt-6 text-center">
          <Link href={`/results/${runId}/`} className="btn-primary">
            View Report →
          </Link>
        </div>
      )}
    </div>
  );
}
