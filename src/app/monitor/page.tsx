"use client";

import { Suspense, useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Terminal, Wifi, WifiOff, Copy, Check } from "lucide-react";
import { CrashLabVisualizer } from "@/components/CrashLabVisualizer";
import { TerminalFeed } from "@/components/TerminalFeed";
import { getChallengeById } from "@/lib/mock-data";
import {
  getApiUrl,
  getSession,
  connectSessionWs,
  copyToClipboard,
  type LiveWsMessage,
  type AgentSessionResponse,
} from "@/lib/api-client";
import { getSystemStatusForLevel } from "@/lib/demo-engine";
import type { FeedEvent } from "@/lib/types";
import { cn } from "@/lib/utils";

function MonitorContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session") || "";

  const [session, setSession] = useState<AgentSessionResponse | null>(null);
  const [feed, setFeed] = useState<FeedEvent[]>([]);
  const [cliConnected, setCliConnected] = useState(false);
  const [wsConnected, setWsConnected] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [systemStatus, setSystemStatus] = useState(getSystemStatusForLevel(1));
  const [instruction, setInstruction] = useState<string | null>(null);
  const [complete, setComplete] = useState<{ score: number; levelsSurvived: number; verdict: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const challenge = session ? getChallengeById(session.challengeId) : null;

  const handleWsMessage = useCallback((msg: LiveWsMessage) => {
    switch (msg.type) {
      case "feed":
        setFeed((f) => [...f, msg.event]);
        break;
      case "level":
        setCurrentLevel(msg.level);
        setSystemStatus(getSystemStatusForLevel(msg.level));
        break;
      case "system":
        setSystemStatus(msg.systemStatus);
        break;
      case "cli":
        setCliConnected(msg.connected);
        break;
      case "instruction":
        setInstruction(msg.requirement);
        setCurrentLevel(msg.level);
        break;
      case "status":
        if (msg.status === "complete") setComplete((c) => c);
        break;
      case "complete":
        setComplete({ score: msg.score, levelsSurvived: msg.levelsSurvived, verdict: msg.verdict });
        break;
    }
  }, []);

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID. Start from the Launch Pad.");
      return;
    }

    getSession(sessionId)
      .then((s) => {
        setSession(s);
        setFeed(s.feed);
        setCliConnected(s.cliConnected);
        setCurrentLevel(s.currentLevel);
        if (s.score !== undefined) {
          setComplete({ score: s.score, levelsSurvived: s.levelsSurvived!, verdict: s.verdict! });
        }
      })
      .catch(() => setError("Session not found. Is the API running?"));

    const ws = connectSessionWs(sessionId, handleWsMessage);
    ws.onopen = () => setWsConnected(true);
    ws.onclose = () => setWsConnected(false);

    const poll = setInterval(() => {
      getSession(sessionId).then((s) => {
        setSession(s);
        setCliConnected(s.cliConnected);
        if (s.score !== undefined) {
          setComplete({ score: s.score, levelsSurvived: s.levelsSurvived ?? 0, verdict: s.verdict ?? "Test complete." });
        }
      }).catch(() => {});
    }, 5000);

    return () => {
      ws.close();
      clearInterval(poll);
    };
  }, [sessionId, handleWsMessage]);

  const cliCommand = `npx failfast-ai connect --session ${sessionId} --api ${getApiUrl()}`;

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="glass-panel p-8 border-neon-red/30">
          <p className="text-neon-red font-mono mb-4">{error}</p>
          <Link href="/run/" className="btn-primary">Go to Launch Pad</Link>
        </div>
      </div>
    );
  }

  if (!session) {
    return <div className="p-12 text-center font-mono text-muted">Connecting to session...</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="badge border-neon-red/30 text-neon-red mb-2">LIVE MONITOR</div>
          <h1 className="text-2xl font-bold font-mono">Crash Test — {session.agentName}</h1>
          <p className="text-muted text-sm font-mono mt-1">
            {challenge?.name} · Session {sessionId.slice(0, 8)}...
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className={cn("flex items-center gap-1.5 text-xs font-mono", wsConnected ? "text-neon-green" : "text-muted")}>
            {wsConnected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {wsConnected ? "LIVE" : "OFFLINE"}
          </div>
          <div className={cn("flex items-center gap-1.5 text-xs font-mono", cliConnected ? "text-neon-green" : "text-neon-yellow")}>
            <Terminal className="w-3 h-3" />
            CLI {cliConnected ? "CONNECTED" : "WAITING"}
          </div>
        </div>
      </div>

      {!cliConnected && !complete && (
        <div className="glass-panel p-5 mb-6 border-neon-yellow/30">
          <h3 className="font-bold mb-2">Waiting for CLI connection</h3>
          <p className="text-sm text-muted mb-3">Run this in your project terminal:</p>
          <div className="bg-surface-elevated rounded-lg p-3 font-mono text-sm flex items-center justify-between gap-3">
            <code className="text-neon-green text-xs break-all">{cliCommand}</code>
            <button
              onClick={async () => {
                const ok = await copyToClipboard(cliCommand);
                if (ok) { setCopied(true); setTimeout(() => setCopied(false), 2000); }
              }}
              className="shrink-0 p-2 text-muted hover:text-foreground"
            >
              {copied ? <Check className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      {complete && (
        <div className="glass-panel p-8 mb-6 border-neon-green/30 text-center font-mono neon-glow-green">
          <div className="text-xs text-neon-cyan mb-2">CRASH TEST COMPLETE</div>
          <div className="text-5xl font-bold text-neon-green mb-2">{complete.score}/100</div>
          <div className="text-muted mb-2">Survived {complete.levelsSurvived}/{session.totalLevels} levels</div>
          <div className="italic text-foreground">&ldquo;{complete.verdict}&rdquo;</div>
          <Link href={`/results/${sessionId}/`} className="btn-primary mt-6 inline-flex">View Detailed Report</Link>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <CrashLabVisualizer
            agentName={session.agentName.toUpperCase()}
            currentLevel={Math.max(currentLevel, 1)}
            totalLevels={session.totalLevels}
            systemStatus={systemStatus}
            isRunning={session.status === "running" || session.status === "awaiting_agent"}
          />

          {instruction && (
            <div className="glass-panel p-5 border-neon-yellow/20">
              <h3 className="font-mono text-xs text-neon-yellow mb-2">CURRENT REQUIREMENT</h3>
              <p className="font-mono text-sm">{instruction}</p>
            </div>
          )}
        </div>

        <TerminalFeed events={feed} className="min-h-[500px]" />
      </div>
    </div>
  );
}

export default function MonitorPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-mono text-muted">Loading monitor...</div>}>
      <MonitorContent />
    </Suspense>
  );
}
