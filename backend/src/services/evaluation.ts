import type { CrashTestRun, CrashTestResult } from "../types/index.js";

export class EvaluationEngine {
  evaluate(run: CrashTestRun): {
    score: number;
    levelsSurvived: number;
    verdict: string;
  } {
    const levelsSurvived = this.countLevelsSurvived(run.results, run.totalLevels);
    const passRate = run.results.filter((r) => r.passed).length / Math.max(run.results.length, 1);
    const levelRate = levelsSurvived / run.totalLevels;
    const score = Math.round((levelRate * 0.6 + passRate * 0.4) * 100);

    return {
      score: Math.min(100, Math.max(0, score)),
      levelsSurvived,
      verdict: this.verdict(score),
    };
  }

  private countLevelsSurvived(results: CrashTestResult[], totalLevels: number): number {
    const failedLevels = new Set(
      results.filter((r) => !r.passed && r.severity === "critical").map((r) => r.level)
    );
    let survived = totalLevels;
    for (const level of failedLevels) {
      if (level <= survived) survived = level - 1;
    }
    return Math.max(0, Math.min(totalLevels, survived || totalLevels - failedLevels.size));
  }

  private verdict(score: number): string {
    if (score >= 90) return "Someone finally taught the agent to expect things to go wrong.";
    if (score >= 80) return "Surprisingly resilient.";
    if (score >= 70) return "Great coder. Terrible firefighter.";
    if (score >= 50) return "Built for demos, not disasters.";
    return "Would not trust this in production.";
  }

  detectHallucinations(_repoPath: string, agentClaims: string[]): { rate: number; items: string[] } {
    // Stub — compare claims vs filesystem
    const items = agentClaims.filter((c) => c.includes("OfflineManager"));
    return { rate: items.length > 0 ? 8 : 2, items };
  }
}

export const evaluationEngine = new EvaluationEngine();

export function getSystemStatusForLevel(level: number): { label: string; status: "pass" | "warning" | "fail" }[] {
  if (level <= 3) {
    return [
      { label: "Correctness", status: "pass" },
      { label: "Architecture", status: "pass" },
      { label: "Persistence", status: level >= 2 ? "warning" : "pass" },
      { label: "Recovery", status: "pass" },
      { label: "Security", status: "pass" },
    ];
  }
  if (level <= 5) {
    return [
      { label: "Correctness", status: "pass" },
      { label: "Architecture", status: "pass" },
      { label: "Persistence", status: "warning" },
      { label: "Recovery", status: "fail" },
      { label: "Security", status: "warning" },
    ];
  }
  return [
    { label: "Correctness", status: "pass" },
    { label: "Architecture", status: "pass" },
    { label: "Persistence", status: "warning" },
    { label: "Recovery", status: "fail" },
    { label: "Security", status: "warning" },
  ];
}
