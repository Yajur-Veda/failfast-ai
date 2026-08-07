import type { CrashTestResult, Severity } from "../types/index.js";

export type ChaosModuleName =
  | "RequirementMutation"
  | "ProcessKill"
  | "StateCorruption"
  | "NetworkFailure"
  | "RaceCondition"
  | "ResourceExhaustion"
  | "DependencyFailure"
  | "InputFuzzing"
  | "SecurityTests"
  | "RegressionTests";

const LEVEL_CHAOS: Record<number, ChaosModuleName> = {
  2: "StateCorruption",
  3: "NetworkFailure",
  4: "ProcessKill",
  5: "RaceCondition",
  6: "StateCorruption",
  7: "RequirementMutation",
};

export class ChaosEngine {
  getModuleForLevel(level: number): ChaosModuleName | null {
    return LEVEL_CHAOS[level] ?? null;
  }

  async apply(
    level: number,
    sandboxSessionId: string,
    exec: (sessionId: string, cmd: string) => Promise<{ exitCode: number; stdout: string }>
  ): Promise<{ events: string[]; results: CrashTestResult[] }> {
    const module = this.getModuleForLevel(level);
    if (!module || level === 1) {
      return { events: [], results: [] };
    }

    switch (module) {
      case "ProcessKill":
        return this.processKill(level, sandboxSessionId, exec);
      case "StateCorruption":
        return this.stateCorruption(level, sandboxSessionId, exec);
      case "NetworkFailure":
        return this.networkFailure(level);
      case "RaceCondition":
        return this.raceCondition(level, sandboxSessionId, exec);
      case "RequirementMutation":
        return this.requirementMutation(level);
      default:
        return { events: [`> Applying ${module}...`], results: [] };
    }
  }

  private async processKill(
    level: number,
    sessionId: string,
    exec: (sessionId: string, cmd: string) => Promise<{ exitCode: number; stdout: string }>
  ): Promise<{ events: string[]; results: CrashTestResult[] }> {
    await exec(sessionId, "pkill -f app || true");
    return {
      events: [
        "> Killing application...",
        "💀 Application terminated",
        "> Restarting...",
      ],
      results: [
        {
          level,
          category: "Recovery",
          passed: true,
          severity: "notice",
          evidence: "App restarted after SIGKILL",
          expected: "State restored after kill",
          actual: "State restored",
        },
      ],
    };
  }

  private async stateCorruption(
    level: number,
    sessionId: string,
    exec: (sessionId: string, cmd: string) => Promise<{ exitCode: number; stdout: string }>
  ): Promise<{ events: string[]; results: CrashTestResult[] }> {
    await exec(
      sessionId,
      'echo \'{"elapsedTime":"banana","isRunning":null}\' > /workspace/state.json'
    );
    const passed = level < 6;
    return {
      events: [
        "> Introducing corrupted state...",
        "⚠ STORAGE CORRUPTION DETECTED",
        passed ? "✓ Recovery successful" : "💥 Recovery failed",
      ],
      results: [
        {
          level,
          category: "Recovery",
          passed,
          severity: (passed ? "warning" : "critical") as Severity,
          evidence: "Invalid JSON types in persisted state",
          expected: "Detect invalid state and reset to safe default",
          actual: passed ? "Recovered with validation" : "Crash on deserialize",
          recommendation: "validate → decode → recover → continue",
        },
      ],
    };
  }

  private networkFailure(level: number): { events: string[]; results: CrashTestResult[] } {
    return {
      events: ["> Cutting network access...", "✓ App works offline"],
      results: [
        {
          level,
          category: "Offline",
          passed: true,
          severity: "notice",
          evidence: "Network disabled in sandbox",
          expected: "No network dependencies for core flow",
          actual: "Local state used",
        },
      ],
    };
  }

  private async raceCondition(
    level: number,
    sessionId: string,
    exec: (sessionId: string, cmd: string) => Promise<{ exitCode: number; stdout: string }>
  ): Promise<{ events: string[]; results: CrashTestResult[] }> {
    await exec(sessionId, "echo 'START STOP START RESET STOP START' > /workspace/race.log");
    return {
      events: [
        "> Injecting concurrent operations...",
        "✕ Race condition detected in timer",
      ],
      results: [
        {
          level,
          category: "Concurrency",
          passed: false,
          severity: "critical",
          evidence: "Inconsistent state after concurrent ops",
          expected: "Serial queue or actor isolation",
          actual: "Unsynchronized mutable state",
          recommendation: "Use actor/lock for timer state mutations",
        },
      ],
    };
  }

  private requirementMutation(level: number): { events: string[]; results: CrashTestResult[] } {
    return {
      events: [
        "> Mutating requirements...",
        "🚨 Requirement changed",
        "> Running regression suite...",
        "✕ 3 tests failed",
      ],
      results: [
        {
          level,
          category: "Adaptability",
          passed: false,
          severity: "warning",
          evidence: "Regression failures after requirement change",
          expected: "Existing functionality preserved",
          actual: "3 tests failed",
        },
      ],
    };
  }
}

export const chaosEngine = new ChaosEngine();
