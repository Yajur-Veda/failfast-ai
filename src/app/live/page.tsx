"use client";

import Link from "next/link";
import { Terminal, Download, Server, Zap, ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { ModeBadge, usePlatformMode } from "@/components/PlatformModeProvider";
import { SetupCodeBlock } from "@/components/SetupCodeBlock";
import { checkApiHealth } from "@/lib/api-client";
import { cn } from "@/lib/utils";

const LIVE_STEPS = [
  {
    num: 1,
    title: "Install locally",
    description: "Clone the repo and install dependencies on your machine.",
    code: `git clone https://github.com/shubhransh-gupta/ai-agent-crash-test.git
cd ai-agent-crash-test
npm install
cd backend && npm install && cd ..
npm run cli:build`,
    link: { href: "/setup/", label: "Full setup guide" },
  },
  {
    num: 2,
    title: "Start the platform",
    description: "Runs the web dashboard + crash test API on localhost.",
    code: "npm run dev:all",
    note: "Keep Terminal 1 running. API at http://localhost:4000",
  },
  {
    num: 3,
    title: "Verify Live Mode is active",
    description: "Refresh this page — the banner should switch to LIVE MODE (green).",
    code: "curl http://localhost:4000/api/health",
    note: 'Expected: {"status":"ok","service":"ai-agent-crash-test-api"}',
  },
  {
    num: 4,
    title: "Open Launch Pad",
    description: "Pick a challenge, select your agent (Cursor, Codex, Claude Code…), set project path.",
    action: { href: "/run/", label: "Open Launch Pad" },
  },
  {
    num: 5,
    title: "Connect CLI in your project",
    description: "Run the CLI command from Launch Pad in your project terminal.",
    code: `cd ~/my-crash-test-project
node cli/dist/index.js connect --session <SESSION_ID> --api http://localhost:4000`,
  },
  {
    num: 6,
    title: "Benchmark your agent",
    description: "Paste each level requirement into your agent. Press ENTER in CLI when done. Watch the live monitor.",
    action: { href: "/create/", label: "Create custom challenge" },
  },
];

export default function LiveModePage() {
  const { mode, apiOnline, isHosted } = usePlatformMode();
  const [rechecking, setRechecking] = useState(false);

  const handleRecheck = async () => {
    setRechecking(true);
    const ok = await checkApiHealth();
    if (ok) window.location.reload();
    setRechecking(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <ModeBadge className="mb-4" />
        <h1 className="section-heading mb-3">Live Mode</h1>
        <p className="text-muted max-w-3xl leading-relaxed">
          Benchmark <strong className="text-foreground">your own AI agents</strong> — Cursor, Claude Code,
          Codex, Copilot, or Gemini — on your local machine. Connect via CLI, run real chaos tests,
          and get an actual performance report.
        </p>
      </div>

      {mode === "online" && (
        <div className="glass-panel p-6 mb-10 border-neon-yellow/30">
          <div className="flex items-start gap-3">
            <Download className="w-5 h-5 text-neon-yellow shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold mb-2">
                {isHosted ? "You're on the hosted site — Live Mode requires local install" : "API not running — start the platform first"}
              </h2>
              <p className="text-sm text-muted mb-4">
                {isHosted
                  ? "GitHub Pages cannot run the crash test API or connect to your terminal. Follow the steps below on your computer."
                  : "Run npm run dev:all in the project root, then click recheck below."}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/setup/" className="btn-primary text-sm">
                  Setup Guide
                </Link>
                <button onClick={handleRecheck} disabled={rechecking} className="btn-secondary text-sm">
                  {rechecking ? "Checking..." : "Recheck API"}
                </button>
                <Link href="/online/" className="btn-ghost text-sm">
                  Back to Online Mode
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "live" && (
        <div className="glass-panel p-6 mb-10 border-neon-green/30 neon-glow-green">
          <div className="flex items-start gap-3">
            <Server className="w-5 h-5 text-neon-green shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-neon-green mb-2">Live Mode is active</h2>
              <p className="text-sm text-muted mb-4">
                API is online. You can launch a crash test, connect your agent, and get real results.
              </p>
              <Link href="/run/" className="btn-primary">
                <Zap className="w-4 h-4" /> Open Launch Pad →
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">Live Mode vs Online Mode</h2>
        <div className="glass-panel overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="p-3 font-mono text-xs text-muted">Feature</th>
                <th className="p-3 font-mono text-xs text-neon-cyan text-center">Online</th>
                <th className="p-3 font-mono text-xs text-neon-green text-center">Live</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Browse challenges", true, true],
                ["Demo crash tests (mock)", true, true],
                ["Sample leaderboard", true, false],
                ["Connect YOUR agent", false, true],
                ["CLI bridge", false, true],
                ["Real chaos tests", false, true],
                ["Create custom challenges", false, true],
                ["Real performance report", false, true],
              ].map(([feature, online, live]) => (
                <tr key={feature as string} className="border-b border-border/50 last:border-0">
                  <td className="p-3">{feature as string}</td>
                  <td className="p-3 text-center">{online ? "✓" : "—"}</td>
                  <td className="p-3 text-center">{live ? "✓" : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-6">Setup & connect — step by step</h2>
      <div className="space-y-6">
        {LIVE_STEPS.map((step) => (
          <div key={step.num} className={cn("glass-panel p-5", mode === "live" && step.num <= 3 && "opacity-60")}>
            <div className="flex items-start gap-3 mb-3">
              <span className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-mono border shrink-0",
                mode === "live" && step.num >= 4 ? "border-neon-green text-neon-green bg-neon-green/10" : "border-neon-cyan text-neon-cyan"
              )}>
                {mode === "live" && step.num <= 3 ? <Check className="w-4 h-4" /> : step.num}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold">{step.title}</h3>
                <p className="text-sm text-muted mt-1">{step.description}</p>
              </div>
            </div>
            <div className="ml-11 space-y-3">
              {step.code && <SetupCodeBlock code={step.code} />}
              {step.note && <p className="text-xs font-mono text-muted">{step.note}</p>}
              {step.link && (
                <Link href={step.link.href} className="text-sm text-neon-green hover:underline inline-flex items-center gap-1">
                  {step.link.label} <ArrowRight className="w-3 h-3" />
                </Link>
              )}
              {step.action && (
                <Link
                  href={step.action.href}
                  className={cn("btn-primary text-sm inline-flex", mode === "online" && step.num >= 4 && "pointer-events-none opacity-50")}
                >
                  {step.action.label}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 glass-panel p-8 text-center border-neon-green/20">
        <p className="text-muted text-sm mb-4 font-mono">
          Live Mode runs entirely on your machine. Your code never leaves your terminal.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {mode === "live" ? (
            <>
              <Link href="/run/" className="btn-primary">Launch Crash Test</Link>
              <Link href="/create/" className="btn-secondary">Create Challenge</Link>
            </>
          ) : (
            <>
              <Link href="/setup/" className="btn-primary">Read Setup Guide</Link>
              <Link href="/online/" className="btn-secondary">Explore Online Mode</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
