import type { AgentRunRequest } from "../types/index.js";
import { sandboxService } from "./sandbox.js";

export interface AgentStep {
  step: string;
  status: "pending" | "running" | "done" | "failed";
}

/**
 * Connects to an AI coding agent. Stub implementation —
 * replace runAgent() with your agent provider integration.
 */
export class AgentConnector {
  async prepareRepo(sessionId: string, repoUrl?: string): Promise<void> {
    if (repoUrl) {
      const safeUrl = repoUrl.trim();
      if (!/^(https?:\/\/|git@)/.test(safeUrl)) {
        throw new Error("Invalid repository URL");
      }
      const escapedUrl = safeUrl.replace(/'/g, "'\\''");
      await sandboxService.execInSandbox(
        sessionId,
        `git clone '${escapedUrl}' /workspace/repo 2>/dev/null || echo "clone skipped (stub)"`
      );
    }
  }

  async runAgent(
    sessionId: string,
    request: AgentRunRequest,
    onStep: (step: AgentStep) => void
  ): Promise<{ success: boolean; output: string }> {
    const steps: AgentStep[] = [
      { step: "Reading requirements...", status: "running" },
      { step: "Designing architecture...", status: "pending" },
      { step: "Writing code...", status: "pending" },
      { step: "Writing tests...", status: "pending" },
      { step: "Running build...", status: "pending" },
      { step: "Running test suite...", status: "pending" },
    ];

    for (let i = 0; i < steps.length; i++) {
      steps[i].status = "running";
      onStep(steps[i]);
      await delay(400 + Math.random() * 300);

      const failAtRace = request.level >= 5 && i === steps.length - 1;
      steps[i].status = failAtRace ? "failed" : "done";
      onStep(steps[i]);

      if (i + 1 < steps.length) {
        steps[i + 1].status = "running";
        onStep(steps[i + 1]);
      }
    }

    await sandboxService.execInSandbox(
      sessionId,
      `echo "level-${request.level}" > /workspace/.agent-output`
    );

    return {
      success: request.level < 5,
      output: `Agent completed level ${request.level}`,
    };
  }

  /**
   * Future: connect via API key to Claude Code, Cursor, etc.
   */
  async connectAgent(_provider: string, _apiKey: string): Promise<{ connected: boolean }> {
    return { connected: true };
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const agentConnector = new AgentConnector();
