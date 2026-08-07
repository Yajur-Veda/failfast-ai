"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { CrashLabVisualizer } from "@/components/CrashLabVisualizer";
import { TerminalFeed } from "@/components/TerminalFeed";
import { getChallengeById } from "@/lib/mock-data";
import {
  createInitialDemoState,
  getSystemStatusForLevel,
  getFeedEventsUpToLevel,
  TOTAL_LEVELS,
} from "@/lib/demo-engine";
import type { DemoState, FeedEvent } from "@/lib/types";
import { cn } from "@/lib/utils";

const LiveCrashTestView = dynamic(
  () => import("@/components/LiveCrashTestView").then((m) => m.LiveCrashTestView),
  {
    ssr: false,
    loading: () => (
      <div className="p-12 text-center font-mono text-muted">Connecting to crash lab API...</div>
    ),
  }
);

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function CrashTestContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const challengeId = searchParams.get("challenge") || "stopwatch";
  const isLive = searchParams.get("live") === "true";
  const isDemo = searchParams.get("demo") === "true" || !isLive;
  const repoUrl = searchParams.get("repo") || undefined;
  const agentName = searchParams.get("agent") || "Custom Agent";

  const challenge = getChallengeById(challengeId) ?? getChallengeById("stopwatch");
  if (!challenge) {
    return (
      <div className="p-12 text-center font-mono text-muted">
        Challenge not found.
      </div>
    );
  }

  if (isLive && !isDemo) {
    return (
      <LiveCrashTestView
        challengeId={challengeId}
        challenge={challenge}
        agentName={agentName}
        repoUrl={repoUrl}
      />
    );
  }

  return <DemoCrashTestView challenge={challenge} router={router} />;
}

function DemoCrashTestView({
  challenge,
  router,
}: {
  challenge: NonNullable<ReturnType<typeof getChallengeById>>;
  router: ReturnType<typeof useRouter>;
}) {
  const [state, setState] = useState<DemoState>(createInitialDemoState());
  const [phase, setPhase] = useState<"setup" | "running" | "complete">("setup");

  const startDemo = useCallback(() => {
    setPhase("running");
    setState({ ...createInitialDemoState(), status: "running", currentLevel: 1 });
  }, []);

  useEffect(() => {
    if (phase !== "running") return;

    let cancelled = false;

    async function runDemo() {
      const allEvents = getFeedEventsUpToLevel(TOTAL_LEVELS);
      let eventIdx = 0;
      const eventsPerLevel = Math.ceil(allEvents.length / TOTAL_LEVELS);

      for (let level = 1; level <= TOTAL_LEVELS; level++) {
        if (cancelled) return;

        setState((s) => ({
          ...s,
          currentLevel: level,
          systemStatus: getSystemStatusForLevel(level),
        }));

        const levelEnd = Math.min(eventIdx + eventsPerLevel, allEvents.length);

        while (eventIdx < levelEnd) {
          if (cancelled) return;
          const event: FeedEvent = allEvents[eventIdx];
          if (!event) break;
          eventIdx++;
          setState((s) => ({ ...s, feed: [...s.feed, event] }));
          await delay(400);
        }

        await delay(500);
      }

      if (cancelled) return;

      setState((s) => ({ ...s, status: "complete", currentLevel: TOTAL_LEVELS }));
      setPhase("complete");
      await delay(2000);
      if (!cancelled) router.push("/results/demo/");
    }

    runDemo().catch((err) => {
      console.error("Demo crash test failed:", err);
      setPhase("setup");
    });

    return () => {
      cancelled = true;
    };
  }, [phase, router]);

  const currentLevelDetail =
    challenge.levelDetails[Math.max(0, state.currentLevel - 1)] ?? challenge.levelDetails[0];

  return (
    <CrashTestLayout
      mode="demo"
      challenge={challenge}
      agentName="Demo Agent"
      state={state}
      phase={phase}
      currentLevelDetail={currentLevelDetail}
      onStart={startDemo}
      resultsHref={phase === "complete" ? "/results/demo/" : undefined}
    />
  );
}

function CrashTestLayout({
  mode,
  challenge,
  agentName,
  state,
  phase,
  currentLevelDetail,
  activities,
  error,
  apiReady,
  onStart,
  resultsHref,
}: {
  mode: "demo" | "live";
  challenge: NonNullable<ReturnType<typeof getChallengeById>>;
  agentName: string;
  state: DemoState;
  phase: "setup" | "running" | "complete";
  currentLevelDetail: (typeof challenge.levelDetails)[0];
  activities?: { step: string; status: "pending" | "running" | "done" | "failed" }[];
  error?: string | null;
  apiReady?: boolean | null;
  onStart?: () => void;
  resultsHref?: string;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="badge border-neon-red/30 text-neon-red">CRASH LAB</span>
          <span className={cn("badge", mode === "live" ? "border-neon-cyan/30 text-neon-cyan" : "")}>
            {mode === "live" ? "Live Mode" : "Demo Mode"}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-mono tracking-tight">AI AGENT CRASH LAB</h1>
      </div>

      {mode === "demo" && phase === "setup" && (
        <div className="glass-panel p-5 mb-6 border-neon-yellow/30">
          <p className="text-sm font-semibold mb-2">This is a simulated demo — not your real agent</p>
          <p className="text-xs text-muted font-mono mb-3">
            To crash test Cursor, Codex, or Claude Code in your terminal with live chaos tests and a real report:
          </p>
          <Link href="/run/" className="btn-primary text-sm">
            Open Launch Pad — Test Your Agent →
          </Link>
        </div>
      )}

      {error && (
        <div className="glass-panel p-4 mb-6 border-neon-red/30 text-neon-red font-mono text-sm">
          {error}
          {apiReady === false && (
            <p className="text-muted mt-2 text-xs">
              Start the API: <code className="text-neon-cyan">npm run dev:backend</code>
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
          <span
            className={cn(
              phase === "running" && "text-neon-yellow animate-pulse-glow",
              phase === "complete" && "text-neon-green",
              phase === "setup" && "text-muted"
            )}
          >
            {phase === "setup" ? "READY" : phase === "running" ? "UNDER TEST" : "COMPLETE"}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <CrashLabVisualizer
            agentName={agentName.toUpperCase()}
            currentLevel={Math.max(state.currentLevel, 1)}
            totalLevels={challenge.levels}
            systemStatus={state.systemStatus}
            isRunning={phase === "running"}
          />

          <div className="glass-panel p-5">
            <h3 className="font-mono text-xs text-neon-cyan mb-3 tracking-wider">MISSION</h3>
            <p className="font-medium mb-3">{currentLevelDetail.requirement || challenge.baseRequirement}</p>
            {currentLevelDetail.adversarialEvent && (
              <p className="font-mono text-sm text-neon-yellow mt-3 border-t border-border pt-3">
                {currentLevelDetail.adversarialEvent}
              </p>
            )}
            <ul className="mt-4 space-y-1 text-sm text-muted font-mono">
              {currentLevelDetail.tests.map((t) => (
                <li key={t}>• {t}</li>
              ))}
            </ul>
          </div>

          <div className="glass-panel p-5">
            <h3 className="font-mono text-xs text-neon-cyan mb-3 tracking-wider">AGENT ACTIVITY</h3>
            <div className="space-y-2 font-mono text-sm">
              {mode === "live" && activities && activities.length > 0 ? (
                activities.map((a) => <ActivityLine key={a.step} step={a.step} status={a.status} />)
              ) : (
                <>
                  <ActivityLine step="Reading requirements..." status="done" />
                  <ActivityLine step="Designing architecture..." status="done" />
                  <ActivityLine step="Creating timer..." status={state.currentLevel >= 1 ? "done" : "pending"} />
                  <ActivityLine step="Writing tests..." status={state.currentLevel >= 2 ? "done" : "pending"} />
                  <ActivityLine step="Running build..." status={state.currentLevel >= 2 ? "done" : "pending"} />
                  <ActivityLine step="Running test suite..." status={state.currentLevel >= 3 ? "done" : "pending"} />
                  <ActivityLine step="Fixing race condition..." status={state.currentLevel >= 5 ? "failed" : "pending"} />
                  <ActivityLine step="Recovering corrupted state..." status={state.currentLevel >= 6 ? "failed" : "pending"} />
                </>
              )}
            </div>
          </div>
        </div>

        <div>
          <TerminalFeed events={state.feed} className="min-h-[500px]" />

          {phase === "setup" && onStart && (
            <div className="mt-6 text-center space-y-3">
              <button onClick={onStart} className="btn-primary">
                💀 Start Crash Test
              </button>
              {mode === "live" && (
                <p className="text-xs text-muted font-mono">Requires backend at localhost:4000</p>
              )}
            </div>
          )}

          {phase === "complete" && resultsHref && (
            <div className="mt-6 text-center">
              <Link href={resultsHref} className="btn-primary block">
                View Full Report →
              </Link>
            </div>
          )}
        </div>
      </div>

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
  const icons = { pending: "○", running: "◉", done: "✓", failed: "✕" };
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
