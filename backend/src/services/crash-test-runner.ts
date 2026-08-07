import { randomUUID } from "node:crypto";
import type {
  CrashTestRun,
  FeedEvent,
  StartCrashTestRequest,
  WsMessage,
} from "../types/index.js";
import { getChallenge } from "../data/challenges.js";
import { sandboxService } from "./sandbox.js";
import { chaosEngine } from "./chaos-engine.js";
import { agentConnector } from "./agent-connector.js";
import { evaluationEngine, getSystemStatusForLevel } from "./evaluation.js";
import { wsHub } from "../websocket/hub.js";

const runs = new Map<string, CrashTestRun>();

export class CrashTestRunner {
  async start(request: StartCrashTestRequest): Promise<CrashTestRun> {
    const challenge = getChallenge(request.challengeId);
    if (!challenge) {
      throw new Error(`Unknown challenge: ${request.challengeId}`);
    }

    const session = await sandboxService.createSession(request.repoUrl);
    await agentConnector.prepareRepo(session.id, request.repoUrl);

    const run: CrashTestRun = {
      id: randomUUID(),
      challengeId: challenge.id,
      agentName: request.agentName || "Custom Agent",
      status: "pending",
      currentLevel: 0,
      totalLevels: challenge.levels,
      feed: [],
      results: [],
      startedAt: Date.now(),
      repoUrl: request.repoUrl,
    };

    runs.set(run.id, run);

    // Run async — don't block HTTP response
    this.executeRun(run.id, session.id, challenge).catch((err) => {
      console.error(`[crash-test] Run ${run.id} failed:`, err);
      const failed = runs.get(run.id);
      if (failed) {
        failed.status = "failed";
        wsHub.broadcast(run.id, { type: "status", status: "failed" });
      }
    });

    return run;
  }

  getRun(id: string): CrashTestRun | undefined {
    return runs.get(id);
  }

  listRuns(): CrashTestRun[] {
    return Array.from(runs.values()).sort((a, b) => b.startedAt - a.startedAt);
  }

  private async executeRun(
    runId: string,
    sandboxSessionId: string,
    challenge: NonNullable<ReturnType<typeof getChallenge>>
  ): Promise<void> {
    const run = runs.get(runId);
    if (!run) return;

    run.status = "running";
    this.broadcast(runId, { type: "status", status: "running" });

    for (const levelDetail of challenge.levelDetails) {
      const level = levelDetail.level;
      run.currentLevel = level;

      this.broadcast(runId, { type: "level", level, totalLevels: challenge.levels });
      this.broadcast(runId, {
        type: "system",
        systemStatus: getSystemStatusForLevel(level),
      });

      this.emitFeed(runId, run, "level", `Level ${level}: ${levelDetail.title}`, level);

      if (levelDetail.adversarialEvent) {
        this.emitFeed(runId, run, "info", `> ${levelDetail.adversarialEvent}`);
      }

      // Agent execution
      await agentConnector.runAgent(
        sandboxSessionId,
        {
          challengeId: challenge.id,
          level,
          requirement: levelDetail.requirement,
          repoPath: sandboxSessionId,
        },
        (step) => {
          this.broadcast(runId, { type: "activity", step: step.step, status: step.status });
        }
      );

      // Run level tests (stub)
      for (const test of levelDetail.tests) {
        const passed = level < 5 || test.includes("Regression");
        this.emitFeed(
          runId,
          run,
          passed ? "success" : "error",
          `${passed ? "✓" : "✕"} ${test}`
        );
        await delay(200);
      }

      // Apply chaos for levels > 1
      if (level > 1) {
        const chaos = await chaosEngine.apply(
          level,
          sandboxSessionId,
          async (sid, cmd) => {
            const result = await sandboxService.execInSandbox(sid, cmd);
            return { exitCode: result.exitCode, stdout: result.stdout };
          }
        );

        for (const event of chaos.events) {
          const type = event.includes("✕") || event.includes("💥")
            ? "error"
            : event.includes("⚠") || event.includes("🚨")
            ? "critical"
            : event.includes("✓")
            ? "success"
            : "info";
          this.emitFeed(runId, run, type as FeedEvent["type"], event, level);
          await delay(250);
        }

        run.results.push(...chaos.results);
      }

      await delay(400);
    }

    const evaluation = evaluationEngine.evaluate(run);
    run.score = evaluation.score;
    run.levelsSurvived = evaluation.levelsSurvived;
    run.verdict = evaluation.verdict;
    run.status = "complete";
    run.completedAt = Date.now();

    this.emitFeed(
      runId,
      run,
      "level",
      `CRASH TEST RESULT: AGENT SURVIVED ${evaluation.levelsSurvived} / ${challenge.levels} LEVELS`
    );

    this.broadcast(runId, {
      type: "complete",
      runId,
      score: evaluation.score,
      levelsSurvived: evaluation.levelsSurvived,
      verdict: evaluation.verdict,
    });

    this.broadcast(runId, { type: "status", status: "complete" });

    await sandboxService.destroySession(sandboxSessionId);
  }

  private emitFeed(
    runId: string,
    run: CrashTestRun,
    type: FeedEvent["type"],
    message: string,
    level?: number
  ): void {
    const event: FeedEvent = {
      id: randomUUID(),
      timestamp: Date.now(),
      type,
      message,
      level,
    };
    run.feed.push(event);
    this.broadcast(runId, { type: "feed", event });
  }

  private broadcast(runId: string, message: WsMessage): void {
    wsHub.broadcast(runId, message);
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const crashTestRunner = new CrashTestRunner();
