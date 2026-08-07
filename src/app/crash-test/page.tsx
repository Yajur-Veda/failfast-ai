"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CrashLabVisualizer } from "@/components/CrashLabVisualizer";
import { TerminalFeed } from "@/components/TerminalFeed";
import { getChallengeById } from "@/lib/mock-data";
import {
  createInitialDemoState,
  getSystemStatusForLevel,
  getFeedEventsUpToLevel,
  getLevelDuration,
  TOTAL_LEVELS,
} from "@/lib/demo-engine";
import type { DemoState } from "@/lib/types";
import { cn } from "@/lib/utils";

function CrashTestContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const challengeId = searchParams.get("challenge") || "stopwatch";
  const isDemo = searchParams.get("demo") === "true";

  const challenge = getChallengeById(challengeId) || getChallengeById("stopwatch")!;
  const [state, setState] = useState<DemoState>(createInitialDemoState());
  const [phase, setPhase] = useState<"setup" | "running" | "complete">("setup");

  const startDemo = useCallback(() => {
    setPhase("running");
    setState({ ...createInitialDemoState(), status: "running", currentLevel: 1 });
  }, []);

  useEffect(() => {
    if (isDemo && phase === "setup") {
      const timer = setTimeout(startDemo, 1500);
      return () => clearTimeout(timer);
    }
  }, [isDemo, phase, startDemo]);

  useEffect(() => {
    if (phase !== "running") return;

    let level = 1;
    let feedIndex = 0;
    const allEvents = getFeedEventsUpToLevel(TOTAL_LEVELS);

    const advanceLevel = () => {
      if (level > TOTAL_LEVELS) {
        setState((s) => ({ ...s, status: "complete", currentLevel: TOTAL_LEVELS }));
        setPhase("complete");
        setTimeout(() => router.push("/results/demo"), 2000);
        return;
      }

      setState((s) => ({
        ...s,
        currentLevel: level,
        systemStatus: getSystemStatusForLevel(level),
      }));

      const eventsForLevel = Math.ceil(allEvents.length / TOTAL_LEVELS);
      const levelEnd = Math.min(feedIndex + eventsForLevel, allEvents.length);

      const feedInterval = setInterval(() => {
        if (feedIndex < levelEnd) {
          const event = allEvents[feedIndex];
          setState((s) => ({
            ...s,
            feed: [...s.feed, event],
          }));
          feedIndex++;
        } else {
          clearInterval(feedInterval);
          level++;
          setTimeout(advanceLevel, 500);
        }
      }, 400);

      return () => clearInterval(feedInterval);
    };

    const timeout = setTimeout(advanceLevel, getLevelDuration(1));
    return () => clearTimeout(timeout);
  }, [phase, router]);

  const currentLevelDetail = challenge.levelDetails[state.currentLevel - 1] || challenge.levelDetails[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="badge border-neon-red/30 text-neon-red">CRASH LAB</span>
          {isDemo && <span className="badge">Demo Mode</span>}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-mono tracking-tight">AI AGENT CRASH LAB</h1>
      </div>

      {/* Status bar */}
      <div className="glass-panel p-4 mb-6 grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-sm">
        <div>
          <span className="text-muted text-xs block">Agent</span>
          <span className="text-neon-green">Demo Agent</span>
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
            phase === "running" && "text-neon-yellow animate-pulse-glow",
            phase === "complete" && "text-neon-green",
            phase === "setup" && "text-muted"
          )}>
            {phase === "setup" ? "INITIALIZING" : phase === "running" ? "UNDER TEST" : "COMPLETE"}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <CrashLabVisualizer
            agentName="DEMO AGENT"
            currentLevel={state.currentLevel || 1}
            totalLevels={challenge.levels}
            systemStatus={state.systemStatus}
            isRunning={phase === "running"}
          />

          {/* Mission */}
          <div className="glass-panel p-5">
            <h3 className="font-mono text-xs text-neon-cyan mb-3 tracking-wider">MISSION</h3>
            <p className="font-medium mb-3">{currentLevelDetail?.requirement || challenge.baseRequirement}</p>
            {currentLevelDetail?.adversarialEvent && (
              <p className="font-mono text-sm text-neon-yellow mt-3 border-t border-border pt-3">
                {currentLevelDetail.adversarialEvent}
              </p>
            )}
            <ul className="mt-4 space-y-1 text-sm text-muted font-mono">
              {currentLevelDetail?.tests.map((t) => (
                <li key={t}>• {t}</li>
              ))}
            </ul>
          </div>

          {/* Agent Activity */}
          <div className="glass-panel p-5">
            <h3 className="font-mono text-xs text-neon-cyan mb-3 tracking-wider">AGENT ACTIVITY</h3>
            <div className="space-y-2 font-mono text-sm">
              <ActivityLine step="Reading requirements..." status="done" />
              <ActivityLine step="Designing architecture..." status="done" />
              <ActivityLine step="Creating timer..." status={state.currentLevel >= 1 ? "done" : "pending"} />
              <ActivityLine step="Writing tests..." status={state.currentLevel >= 2 ? "done" : "pending"} />
              <ActivityLine step="Running build..." status={state.currentLevel >= 2 ? "done" : "pending"} />
              <ActivityLine step="Running test suite..." status={state.currentLevel >= 3 ? "done" : "pending"} />
              <ActivityLine step="Adding persistence..." status={state.currentLevel >= 2 ? "done" : "pending"} />
              <ActivityLine step="Handling offline mode..." status={state.currentLevel >= 3 ? "done" : "pending"} />
              <ActivityLine step="Recovering from kill..." status={state.currentLevel >= 4 ? "done" : state.currentLevel === 4 ? "running" : "pending"} />
              <ActivityLine step="Fixing race condition..." status={state.currentLevel >= 5 ? "failed" : "pending"} />
              <ActivityLine step="Recovering corrupted state..." status={state.currentLevel >= 6 ? "failed" : "pending"} />
              <ActivityLine step="Implementing countdown..." status={state.currentLevel >= 7 ? "running" : "pending"} />
            </div>
          </div>
        </div>

        {/* Right column - Feed */}
        <div>
          <TerminalFeed events={state.feed} className="min-h-[500px]" />

          {phase === "setup" && (
            <div className="mt-6 text-center">
              <button onClick={startDemo} className="btn-primary">
                💀 Start Crash Test
              </button>
            </div>
          )}

          {phase === "complete" && (
            <div className="mt-6 text-center space-y-3">
              <Link href="/results/demo" className="btn-primary block">
                View Full Report →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Level progression */}
      <div className="mt-8 glass-panel p-5">
        <h3 className="font-mono text-xs text-muted mb-4 tracking-wider">LEVEL PROGRESSION</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {challenge.levelDetails.map((level) => (
            <div
              key={level.level}
              className={cn(
                "p-3 rounded-lg border text-center font-mono text-xs transition-all",
                state.currentLevel >= level.level
                  ? state.currentLevel === level.level && phase === "running"
                    ? "border-neon-yellow bg-neon-yellow/10 text-neon-yellow"
                    : level.level <= 5
                    ? "border-neon-green/30 bg-neon-green/5 text-neon-green"
                    : "border-neon-red/30 bg-neon-red/5 text-neon-red"
                  : "border-border text-muted"
              )}
            >
              <div className="font-bold mb-1">L{level.level}</div>
              <div className="text-[10px] opacity-70">{level.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ActivityLine({ step, status }: { step: string; status: "pending" | "running" | "done" | "failed" }) {
  const icons = {
    pending: "○",
    running: "◉",
    done: "✓",
    failed: "✕",
  };
  const colors = {
    pending: "text-muted",
    running: "text-neon-yellow animate-pulse-glow",
    done: "text-neon-green",
    failed: "text-neon-red",
  };

  return (
    <div className={cn("flex items-center gap-2", colors[status])}>
      <span className="w-4">{icons[status]}</span>
      <span>&gt; {step}</span>
    </div>
  );
}

export default function CrashTestPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-mono text-muted">Initializing crash lab...</div>}>
      <CrashTestContent />
    </Suspense>
  );
}
