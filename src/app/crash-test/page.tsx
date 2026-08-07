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
import { useLiveCrashTest } from "@/lib/use-live-crash-test";
import { checkApiHealth } from "@/lib/api-client";
import type { DemoState } from "@/lib/types";
import { cn } from "@/lib/utils";

function CrashTestContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const challengeId = searchParams.get("challenge") || "stopwatch";
  const isDemo = searchParams.get("demo") === "true";
  const isLive = searchParams.get("live") === "true";
  const repoUrl = searchParams.get("repo") || undefined;
  const agentName = searchParams.get("agent") || "Custom Agent";

  const challenge = getChallengeById(challengeId) || getChallengeById("stopwatch")!;
  const mode: "demo" | "live" = isLive && !isDemo ? "live" : "demo";

  if (mode === "live") {
    return (
      <LiveCrashTestView
        challengeId={challengeId}
        challenge={challenge}
        agentName={agentName}
        repoUrl={repoUrl}
      />
    );
  }

  return <DemoCrashTestView challenge={challenge} challengeId={challengeId} router={router} />;
}

function LiveCrashTestView({
  challengeId,
  challenge,
  agentName,
  repoUrl,
}: {
  challengeId: string;
  challenge: NonNullable<ReturnType<typeof getChallengeById>>;
  agentName: string;
  repoUrl?: string;
}) {
  const [apiReady, setApiReady] = useState<boolean | null>(null);
  const { state, phase, error, activities, start } = useLiveCrashTest({
    challengeId,
    agentName,
    repoUrl,
    autoStart: false,
  });

  useEffect(() => {
    checkApiHealth().then(setApiReady);
  }, []);

  const currentLevelDetail = challenge.levelDetails[state.currentLevel - 1] || challenge.levelDetails[0];

  return (
    <CrashTestLayout
      mode="live"
      challenge={challenge}
      agentName={agentName}
      state={state}
      phase={phase === "error" ? "setup" : phase}
      currentLevelDetail={currentLevelDetail}
      activities={activities}
      error={error}
      apiReady={apiReady}
      onStart={start}
      resultsHref={state.status === "complete" ? `/results/live` : undefined}
    />
  );
}

function DemoCrashTestView({
  challenge,
  router,
}: {
  challenge: NonNullable<ReturnType<typeof getChallengeById>>;
  challengeId: string;
  router: ReturnType<typeof useRouter>;
}) {
  const [state, setState] = useState<DemoState>(createInitialDemoState());
  const [phase, setPhase] = useState<"setup" | "running" | "complete">("setup");

  const startDemo = useCallback(() => {
    setPhase("running");
    setState({ ...createInitialDemoState(), status: "running", currentLevel: 1 });
  }, []);

  useEffect(() => {
    const isDemo = true;
    if (isDemo && phase === "setup") {
      const timer = setTimeout(startDemo, 1500);
      return () => clearTimeout(timer);
    }
  }, [phase, startDemo]);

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
          setState((s) => ({ ...s, feed: [...s.feed, event] }));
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
    <CrashTestLayout
      mode="demo"
      challenge={challenge}
      agentName="Demo Agent"
      state={state}
      phase={phase}
      currentLevelDetail={currentLevelDetail}
      onStart={startDemo}
      resultsHref={phase === "complete" ? "/results/demo" : undefined}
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
        <div className="space-y-6">
          <CrashLabVisualizer
            agentName={agentName.toUpperCase()}
            currentLevel={state.currentLevel || 1}
            totalLevels={challenge.levels}
            systemStatus={state.systemStatus}
            isRunning={phase === "running"}
          />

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

          {phase === "setup" && mode === "live" && onStart && (
            <div className="mt-6 text-center space-y-3">
              <button onClick={onStart} className="btn-primary" disabled={apiReady === false}>
                💀 Start Live Crash Test
              </button>
              <p className="text-xs text-muted font-mono">
                Requires backend at localhost:4000
              </p>
            </div>
          )}

          {phase === "setup" && mode === "demo" && onStart && (
            <div className="mt-6 text-center">
              <button onClick={onStart} className="btn-primary">💀 Start Crash Test</button>
            </div>
          )}

          {phase === "complete" && resultsHref && (
            <div className="mt-6 text-center">
              <Link href={resultsHref} className="btn-primary block">View Full Report →</Link>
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
