"use client";

import Link from "next/link";
import { COMPARISON } from "@/lib/mock-data";
import { ModeBadge } from "@/components/PlatformModeProvider";
import type { Scorecard } from "@/lib/types";

const METRICS: (keyof Scorecard)[] = [
  "correctness",
  "robustness",
  "recovery",
  "security",
  "testing",
  "adaptability",
];

const LABELS: Record<string, string> = {
  correctness: "Correctness",
  robustness: "Robustness",
  recovery: "Recovery",
  security: "Security",
  testing: "Testing",
  adaptability: "Adaptability",
};

function ComparisonBar({ value1, value2 }: { value1: number; value2: number }) {
  const max = Math.max(value1, value2, 1);
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-1">
        <div className="h-2 bg-surface-elevated rounded-full overflow-hidden">
          <div
            className="h-full bg-neon-green rounded-full transition-all duration-1000"
            style={{ width: `${(value1 / 100) * 100}%` }}
          />
        </div>
      </div>
      <div className="space-y-1">
        <div className="h-2 bg-surface-elevated rounded-full overflow-hidden">
          <div
            className="h-full bg-neon-cyan rounded-full transition-all duration-1000"
            style={{ width: `${(value2 / 100) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function ComparePage() {
  const { agent1, agent2, winner, headline } = COMPARISON;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <ModeBadge className="mb-4 inline-flex" />
        <h1 className="section-heading mb-3">Agent Comparison</h1>
        <p className="text-muted">Online Mode — sample head-to-head results (mock data).</p>
        <p className="badge mt-4 border-neon-cyan/30 text-neon-cyan">Sample / Mock Data Only</p>
        <p className="text-xs text-muted mt-3 font-mono">
          <Link href="/live/" className="text-neon-green hover:underline">Live Mode</Link> — compare your own agent runs
        </p>
      </div>

      <div className="glass-panel p-8 mb-8">
        <div className="grid grid-cols-3 items-center mb-8 text-center">
          <div>
            <div className="text-xl font-bold text-neon-green">{agent1.name}</div>
            {agent1.name === winner && (
              <span className="text-xs font-mono text-neon-green mt-1 block">WINNER</span>
            )}
          </div>
          <div className="text-muted font-mono text-sm">vs</div>
          <div>
            <div className="text-xl font-bold text-neon-cyan">{agent2.name}</div>
            {agent2.name === winner && (
              <span className="text-xs font-mono text-neon-cyan mt-1 block">WINNER</span>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {METRICS.map((metric) => (
            <div key={metric}>
              <div className="grid grid-cols-3 text-sm mb-2 font-mono">
                <span className="text-neon-green">{agent1.scorecard[metric]}</span>
                <span className="text-center text-muted">{LABELS[metric]}</span>
                <span className="text-right text-neon-cyan">{agent2.scorecard[metric]}</span>
              </div>
              <ComparisonBar
                value1={agent1.scorecard[metric]}
                value2={agent2.scorecard[metric]}
              />
            </div>
          ))}

          <div className="pt-6 border-t border-border grid grid-cols-3 text-sm font-mono">
            <span className="text-neon-green">{agent1.hallucinationRate}%</span>
            <span className="text-center text-muted">Hallucinations</span>
            <span className="text-right text-neon-cyan">{agent2.hallucinationRate}%</span>
          </div>

          <div className="grid grid-cols-3 text-sm font-mono">
            <span className="text-neon-green">{agent1.levelsSurvived}</span>
            <span className="text-center text-muted">Levels Survived</span>
            <span className="text-right text-neon-cyan">{agent2.levelsSurvived}</span>
          </div>
        </div>
      </div>

      <div className="text-center glass-panel p-6 border-neon-green/20">
        <p className="text-lg font-semibold text-neon-green">{headline}</p>
      </div>
    </div>
  );
}
