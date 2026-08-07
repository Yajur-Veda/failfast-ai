import type { CrashTestResult } from "./types";

/**
 * Chaos Engine — adversarial testing modules for AI agent crash tests.
 * Each module injects a specific type of chaos and returns normalized results.
 */

export interface ChaosModule {
  name: string;
  description: string;
  execute(context: ChaosContext): Promise<CrashTestResult[]>;
}

export interface ChaosContext {
  level: number;
  challengeId: string;
  repositoryPath: string;
  agentLog: string[];
}

export const CHAOS_MODULES = [
  "RequirementMutation",
  "ProcessKill",
  "StateCorruption",
  "NetworkFailure",
  "RaceCondition",
  "ResourceExhaustion",
  "DependencyFailure",
  "InputFuzzing",
  "SecurityTests",
  "RegressionTests",
] as const;

export type ChaosModuleName = (typeof CHAOS_MODULES)[number];

/** Placeholder module definitions for future backend integration */
export const CRASH_TEST_ENGINE = {
  name: "CrashTestEngine",
  modules: CHAOS_MODULES,
  async runLevel(_level: number, _context: ChaosContext): Promise<CrashTestResult[]> {
    // Backend implementation will orchestrate modules per level
    return [];
  },
};

export function createResult(
  partial: Omit<CrashTestResult, "level"> & { level?: number }
): CrashTestResult {
  return {
    level: partial.level ?? 1,
    category: partial.category,
    passed: partial.passed,
    severity: partial.severity,
    evidence: partial.evidence,
    expected: partial.expected,
    actual: partial.actual,
    recommendation: partial.recommendation,
  };
}
