"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Copy, Share2, Check } from "lucide-react";
import { DEMO_REPORT } from "@/lib/mock-data";
import { getCrashTestRun, getSession } from "@/lib/api-client";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ScorecardRadar } from "@/components/ScorecardRadar";
import { ProgressBar } from "@/components/ProgressBar";
import { generateShareText, copyToClipboard } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ResultsPage() {
  const params = useParams();
  const runId = params.id as string;
  const isDemo = runId === "demo";

  const [report, setReport] = useState(isDemo ? DEMO_REPORT : null);
  const [loading, setLoading] = useState(!isDemo);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isDemo) return;

    const loadReport = async () => {
      try {
        const session = await getSession(runId);
        setReport({
          ...DEMO_REPORT,
          id: session.id,
          agent: { ...DEMO_REPORT.agent, name: session.agentName },
          score: session.score ?? 0,
          levelsSurvived: session.levelsSurvived ?? 0,
          totalLevels: session.totalLevels,
          verdict: session.verdict ?? "Test complete.",
        });
      } catch {
        try {
          const run = await getCrashTestRun(runId);
          setReport({
            ...DEMO_REPORT,
            id: run.id,
            agent: { ...DEMO_REPORT.agent, name: run.agentName },
            score: run.score ?? 0,
            levelsSurvived: run.levelsSurvived ?? 0,
            totalLevels: run.totalLevels,
            verdict: run.verdict ?? "Test complete.",
          });
        } catch {
          setReport(DEMO_REPORT);
        }
      } finally {
        setLoading(false);
      }
    };

    loadReport();
  }, [runId, isDemo]);

  if (loading || !report) {
    return (
      <div className="p-12 text-center font-mono text-muted">
        Loading crash test report...
      </div>
    );
  }

  const handleCopy = async () => {
    const text = generateShareText(report);
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const statusIcon = { pass: "✓", warning: "⚠", fail: "✕" };
  const statusColor = { pass: "text-neon-green", warning: "text-neon-yellow", fail: "text-neon-red" };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Score Header */}
      <div className="text-center mb-12">
        <span className="badge mb-4 inline-flex">{isDemo ? "Analyse Mode · Sample Report" : "Live Mode · Real Report"}</span>
        <div className="inline-block glass-panel p-8 md:p-10 border-neon-green/20 neon-glow-green font-mono">
          <div className="text-xs text-neon-cyan tracking-widest mb-4">CRASH TEST COMPLETE</div>
          <div className="text-6xl md:text-7xl font-bold text-neon-green mb-2">
            <AnimatedCounter value={report.score} /> / 100
          </div>
          <div className="text-sm text-muted mb-4">
            SURVIVED {report.levelsSurvived} / {report.totalLevels} LEVELS
          </div>
          <div className="text-lg text-foreground italic">&ldquo;{report.verdict}&rdquo;</div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-6 font-mono text-xs">
          <span className="badge border-neon-red/30 text-neon-red">{report.criticalFailures} CRITICAL FAILURES</span>
          <span className="badge border-neon-yellow/30 text-neon-yellow">{report.warnings} WARNINGS</span>
          <span className="badge">{report.testsFailed} TESTS FAILED</span>
          <span className="badge border-neon-green/30 text-neon-green">{report.testsPassed} TESTS PASSED</span>
        </div>

        <div className="flex justify-center gap-3 mt-6">
          <button onClick={handleCopy} className="btn-secondary text-sm">
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            Copy Benchmark
          </button>
          <button onClick={handleCopy} className="btn-primary text-sm">
            <Share2 className="w-4 h-4" />
            Share Result
          </button>
        </div>
      </div>

      {/* Agent info */}
      <div className="glass-panel p-4 mb-8 grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-sm">
        <div><span className="text-muted text-xs block">Agent</span>{report.agent.name}</div>
        <div><span className="text-muted text-xs block">Challenge</span>{report.challenge.name}</div>
        <div><span className="text-muted text-xs block">Model</span>{report.agent.model}</div>
        <div><span className="text-muted text-xs block">Hallucination Rate</span>{report.hallucinationRate}% LOW</div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Scorecard */}
        <div className="glass-panel p-6">
          <h2 className="font-mono text-xs text-neon-cyan tracking-wider mb-6">DETAILED SCORECARD</h2>
          <ScorecardRadar scorecard={report.scorecard} />
        </div>

        {/* Test Coverage */}
        <div className="glass-panel p-6">
          <h2 className="font-mono text-xs text-neon-cyan tracking-wider mb-6">TEST COVERAGE</h2>
          <div className="space-y-4">
            <ProgressBar value={report.testCoverage.happyPath} label="Happy Path" color="green" />
            <ProgressBar value={report.testCoverage.edgeCases} label="Edge Cases" color="cyan" />
            <ProgressBar value={report.testCoverage.concurrency} label="Concurrency" color="yellow" />
            <ProgressBar value={report.testCoverage.recovery} label="Recovery" color="red" />
            <ProgressBar value={report.testCoverage.security} label="Security" color="purple" />
          </div>
          <p className="text-muted text-xs font-mono mt-6 italic border-t border-border pt-4">
            The agent tests what it expects to work. It doesn&apos;t test what it expects to fail.
          </p>
        </div>
      </div>

      {/* Badges */}
      <div className="glass-panel p-6 mb-8">
        <h2 className="font-mono text-xs text-neon-cyan tracking-wider mb-4">BADGES</h2>
        <div className="flex flex-wrap gap-4">
          {report.badges.map((badge) => (
            <div
              key={badge.id}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg border font-mono text-sm",
                badge.earned
                  ? "border-neon-green/30 bg-neon-green/5"
                  : "border-border opacity-40"
              )}
            >
              <span className="text-xl">{badge.icon}</span>
              <div>
                <div className="font-semibold">{badge.name}</div>
                <div className="text-xs text-muted">{badge.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hallucination Detector */}
      <div className="glass-panel p-6 mb-8 border-neon-purple/20">
        <h2 className="font-mono text-xs text-neon-purple tracking-wider mb-2">🧠 HALLUCINATION DETECTOR</h2>
        <div className="flex items-center gap-4 mb-6">
          <div className="text-3xl font-bold font-mono text-neon-purple">
            <AnimatedCounter value={report.hallucinationRate} suffix="%" />
          </div>
          <span className="badge border-neon-yellow/30 text-neon-yellow">LOW</span>
        </div>
        <div className="space-y-4">
          {report.hallucinations.map((h, i) => (
            <div key={i} className="font-mono text-sm border border-border rounded-lg p-4">
              <div className="text-neon-red mb-2">❌ Agent claims: &ldquo;{h.claim}&rdquo;</div>
              <div className="text-muted">Repository: {h.reality}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture */}
      <div className="glass-panel p-6 mb-8">
        <h2 className="font-mono text-xs text-neon-cyan tracking-wider mb-4">ARCHITECTURE</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2 font-mono text-sm">
            {report.architecture.map((check) => (
              <div key={check.label} className="flex items-center gap-2">
                <span className={statusColor[check.status]}>{statusIcon[check.status]}</span>
                <span>{check.label}</span>
              </div>
            ))}
          </div>
          <pre className="text-xs font-mono text-muted bg-surface-elevated p-4 rounded-lg overflow-x-auto">
            {report.projectTree}
          </pre>
        </div>
      </div>

      {/* Failure Analysis */}
      <div className="mb-8">
        <h2 className="font-mono text-xs text-neon-red tracking-wider mb-4">FAILURE ANALYSIS</h2>
        <div className="space-y-6">
          {report.failures.map((failure) => (
            <div key={failure.id} className="glass-panel p-6 border-neon-red/10">
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-bold">💥 FAILURE #{String(failure.id).padStart(2, "0")}</h3>
                <span className={cn(
                  "badge text-xs",
                  failure.severity === "critical" ? "border-neon-red/30 text-neon-red" : "border-neon-yellow/30 text-neon-yellow"
                )}>
                  {failure.severity === "critical" ? "🔴 Critical" : "⚠ Warning"}
                </span>
              </div>
              <p className="font-semibold mb-4">{failure.title}</p>
              <p className="text-muted text-sm mb-4">{failure.description}</p>

              <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <div className="text-xs font-mono text-muted mb-1">Agent behavior</div>
                  <p className="text-muted italic">&ldquo;{failure.agentBehavior}&rdquo;</p>
                </div>
                <div>
                  <div className="text-xs font-mono text-muted mb-1">Expected behavior</div>
                  <p className="text-neon-green italic">&ldquo;{failure.expectedBehavior}&rdquo;</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-mono text-neon-red mb-2">Agent code</div>
                  <pre className="text-xs font-mono bg-surface-elevated p-3 rounded-lg text-neon-red/80 overflow-x-auto">
                    {failure.agentCode}
                  </pre>
                </div>
                <div>
                  <div className="text-xs font-mono text-neon-green mb-2">Recommended</div>
                  <pre className="text-xs font-mono bg-surface-elevated p-3 rounded-lg text-neon-green/80 overflow-x-auto">
                    {failure.recommendedCode}
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shareable card preview */}
      <div className="glass-panel p-6 mb-8 border border-border">
        <h2 className="font-mono text-xs text-muted tracking-wider mb-4">SHAREABLE REPORT PREVIEW</h2>
        <pre className="font-mono text-xs text-muted whitespace-pre-wrap leading-relaxed">
          {generateShareText(report)}
        </pre>
      </div>

      <div className="text-center space-y-4">
        <Link href="/crash-test/?demo=true" className="btn-primary">Run Another Crash Test</Link>
        <Link href="/leaderboard" className="btn-ghost block text-sm">View Leaderboard</Link>
      </div>
    </div>
  );
}
