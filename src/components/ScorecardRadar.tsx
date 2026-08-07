"use client";

import { cn } from "@/lib/utils";
import type { Scorecard } from "@/lib/types";
import { AnimatedCounter } from "./AnimatedCounter";

interface ScorecardRadarProps {
  scorecard: Scorecard;
  className?: string;
  animated?: boolean;
}

const CATEGORIES: (keyof Scorecard)[] = [
  "correctness",
  "robustness",
  "architecture",
  "recovery",
  "security",
  "testing",
  "adaptability",
];

const LABELS: Record<keyof Scorecard, string> = {
  correctness: "CORRECTNESS",
  robustness: "ROBUSTNESS",
  architecture: "ARCHITECTURE",
  recovery: "RECOVERY",
  security: "SECURITY",
  testing: "TESTING",
  adaptability: "ADAPTABILITY",
};

function getScoreColor(score: number): string {
  if (score >= 80) return "text-neon-green";
  if (score >= 60) return "text-neon-yellow";
  return "text-neon-red";
}

function getBarColor(score: number): string {
  if (score >= 80) return "bg-neon-green";
  if (score >= 60) return "bg-neon-yellow";
  return "bg-neon-red";
}

export function ScorecardRadar({ scorecard, className, animated = true }: ScorecardRadarProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {CATEGORIES.map((key) => {
        const value = scorecard[key];
        return (
          <div key={key} className="space-y-1">
            <div className="flex justify-between items-center font-mono text-xs">
              <span className="text-muted tracking-wider">{LABELS[key]}</span>
              <span className={cn("font-semibold", getScoreColor(value))}>
                {animated ? <AnimatedCounter value={value} duration={1200} /> : value}
              </span>
            </div>
            <div className="h-1 bg-surface-elevated rounded-full overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all duration-1000", getBarColor(value))}
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
