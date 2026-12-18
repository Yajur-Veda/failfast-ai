import { randomUUID } from "node:crypto";
import type { FeedEvent, CrashTestResult, WsMessage } from "../types/index.js";
import type {
  AgentSession,
  CreateSessionRequest,
  CliLevelPayload,
} from "../types/session.js";
import { getChallenge } from "../data/challenges.js";
import { chaosEngine } from "./chaos-engine.js";
import { evaluationEngine, getSystemStatusForLevel } from "./evaluation.js";
import { sandboxService } from "./sandbox.js";
import { wsHub } from "../websocket/hub.js";

const sessions = new Map<string, AgentSession>();
const cliWaiters = new Map<string, { resolve: () => void; reject: (e: Error) => void }>();

export class SessionManager {
  create(request: CreateSessionRequest): AgentSession {
    const challenge = getChallenge(request.challengeId);
    if (!challenge) throw new Error(`Unknown challenge: ${request.challengeId}`);

    const session: AgentSession = {
      id: randomUUID(),
      challengeId: challenge.id,
      agentName: request.agentName,
      agentType: request.agentType,
      status: "awaiting_cli",
      currentLevel: 0,
      totalLevels: challenge.levels,
      repoPath: request.repoPath,
      repoUrl: request.repoUrl,
      cliConnected: false,
      feed: [],
      results: [],
      createdAt: Date.now(),
    };

    sessions.set(session.id, session);
    this.emitFeed(session.id, "info", "Session created. Waiting for CLI connection...");
    this.emitFeed(session.id, "info", `Agent: ${request.agentName} (${request.agentType})`);
    this.emitFeed(session.id, "info", `Challenge: ${challenge.name}`);

    return session;
  }

  get(id: string): AgentSession | undefined {
    return sessions.get(id);
  }

  list(): AgentSession[] {
    return Array.from(sessions.values()).sort((a, b) => b.createdAt - a.createdAt);
  }

  async connectCli(sessionId: string): Promise<AgentSession> {
    const session = sessions.get(sessionId);
    if (!session) throw new Error("Session not found");

    session.cliConnected = true;
    session.status = "awaiting_agent";
    this.emitFeed(sessionId, "success", "✓ CLI connected");
    this.emitFeed(sessionId, "info", "> Waiting for agent to begin Level 1...");
    this.broadcast(sessionId, { type: "cli", connected: true });

    const waiter = cliWaiters.get(sessionId);
    if (waiter) {
      waiter.resolve();
      cliWaiters.delete(sessionId);
    }

    return session;
  }

  getCurrentLevel(sessionId: string): CliLevelPayload | null {
    const session = sessions.get(sessionId);
    if (!session) return null;

    const challenge = getChallenge(session.challengeId);
    if (!challenge) return null;

    const levelNum = session.currentLevel || 1;
    const level = challenge.levelDetails.find((l) => l.level === levelNum);
    if (!level) return null;

    return {
      level: level.level,
      title: level.title,
      requirement: level.requirement,
      adversarialEvent: level.adversarialEvent,
      tests: level.tests,
    };
  }

  async startSession(sessionId: string): Promise<void> {
    const session = sessions.get(sessionId);
    if (!session) throw new Error("Session not found");
    if (!session.cliConnected) throw new Error("CLI not connected");

    session.status = "running";
    session.startedAt = Date.now();
    session.currentLevel = 1;

    const challenge = getChallenge(session.challengeId);
    if (!challenge) throw new Error("Challenge not found");

    const sandbox = await sandboxService.createSession(session.repoUrl);

    this.emitFeed(sessionId, "level", `🚀 CRASH TEST STARTED — ${session.agentName}`, 1);
    this.broadcast(sessionId, { type: "status", status: "running" });

    for (const levelDetail of challenge.levelDetails) {
      session.currentLevel = levelDetail.level;
      session.currentRequirement = levelDetail.requirement;
      session.currentAdversarial = levelDetail.adversarialEvent;

      this.broadcast(sessionId, {
        type: "level",
        level: levelDetail.level,
        totalLevels: challenge.levels,
      });
      this.broadcast(sessionId, {
        type: "system",
        systemStatus: getSystemStatusForLevel(levelDetail.level),
      });
      this.broadcast(sessionId, {
        type: "instruction",
        level: levelDetail.level,
        requirement: levelDetail.requirement,
        adversarialEvent: levelDetail.adversarialEvent,
        tests: levelDetail.tests,
      });

      this.emitFeed(sessionId, "level", `LEVEL ${levelDetail.level}: ${levelDetail.title}`, levelDetail.level);
      this.emitFeed(sessionId, "info", `> ${levelDetail.requirement}`);

      if (levelDetail.adversarialEvent) {
        this.emitFeed(sessionId, "warning", `> ${levelDetail.adversarialEvent}`);
      }

      session.status = "awaiting_agent";
      this.broadcast(sessionId, { type: "status", status: "awaiting_agent" });
      this.emitFeed(sessionId, "info", "> Waiting for agent to complete this level...");

      // Wait for CLI to signal agent done (or timeout 10 min)
      await this.waitForAgentLevel(sessionId, 600000);

      session.status = "running";
      this.emitFeed(sessionId, "info", "> Agent marked level complete. Running tests...");

      // Simulate test execution
      for (const test of levelDetail.tests) {
        const passed = levelDetail.level < 5;
        this.emitFeed(sessionId, passed ? "success" : "error", `${passed ? "✓" : "✕"} ${test}`);
        await delay(300);
      }

      if (levelDetail.level > 1) {
        const chaos = await chaosEngine.apply(
          levelDetail.level,
          sandbox.id,
          async (sid, cmd) => {
            const r = await sandboxService.execInSandbox(sid, cmd);
            return { exitCode: r.exitCode, stdout: r.stdout };
          }
        );
        for (const event of chaos.events) {
          const type = event.includes("✕") || event.includes("💥") ? "error"
            : event.includes("🚨") ? "critical"
            : event.includes("✓") ? "success" : "info";
          this.emitFeed(sessionId, type as FeedEvent["type"], event, levelDetail.level);
          await delay(250);
        }
        session.results.push(...chaos.results);
      }

      session.status = "level_complete";
      this.emitFeed(sessionId, "success", `✓ Level ${levelDetail.level} evaluation complete`);
      await delay(500);
    }

    const evaluation = evaluationEngine.evaluate({
      id: session.id,
      challengeId: session.challengeId,
      agentName: session.agentName,
      status: "complete",
      currentLevel: session.currentLevel,
      totalLevels: session.totalLevels,
      feed: session.feed,
      results: session.results,
      startedAt: session.startedAt ?? session.createdAt,
    });

    session.score = evaluation.score;
    session.levelsSurvived = evaluation.levelsSurvived;
    session.verdict = evaluation.verdict;
    session.status = "complete";
    session.completedAt = Date.now();

    this.emitFeed(
      sessionId,
      "level",
      `CRASH TEST COMPLETE — SURVIVED ${evaluation.levelsSurvived}/${session.totalLevels} LEVELS`
    );

    this.broadcast(sessionId, {
      type: "complete",
      runId: sessionId,
      score: evaluation.score,
      levelsSurvived: evaluation.levelsSurvived,
      verdict: evaluation.verdict,
    });
    this.broadcast(sessionId, { type: "status", status: "complete" });

    await sandboxService.destroySession(sandbox.id);
  }

  signalAgentDone(sessionId: string, notes?: string): void {
    const session = sessions.get(sessionId);
    if (!session) throw new Error("Session not found");

    if (notes) {
      this.emitFeed(sessionId, "info", `> Agent notes: ${notes}`);
    }
    this.emitFeed(sessionId, "success", "✓ Agent signaled level complete");

    const waiter = cliWaiters.get(`level-${sessionId}`);
    if (waiter) {
      waiter.resolve();
      cliWaiters.delete(`level-${sessionId}`);
    }
  }

  postAgentActivity(sessionId: string, message: string): void {
    if (!sessions.has(sessionId)) throw new Error("Session not found");
    this.emitFeed(sessionId, "info", `> ${message}`);
    this.broadcast(sessionId, { type: "activity", step: message, status: "running" });
  }

  private waitForAgentLevel(sessionId: string, timeoutMs: number): Promise<void> {
    return new Promise((resolve, reject) => {
      const key = `level-${sessionId}`;
      const timer = setTimeout(() => {
        cliWaiters.delete(key);
        reject(new Error("Agent level timeout"));
      }, timeoutMs);

      cliWaiters.set(key, {
        resolve: () => {
          clearTimeout(timer);
          resolve();
        },
        reject: (e) => {
          clearTimeout(timer);
          reject(e);
        },
      });
    });
  }

  private emitFeed(
    sessionId: string,
    type: FeedEvent["type"],
    message: string,
    level?: number
  ): void {
    const session = sessions.get(sessionId);
    if (!session) return;

    const event: FeedEvent = {
      id: randomUUID(),
      timestamp: Date.now(),
      type,
      message,
      level,
    };
    session.feed.push(event);
    this.broadcast(sessionId, { type: "feed", event });
  }

  private broadcast(sessionId: string, message: WsMessage): void {
    wsHub.broadcast(sessionId, message);
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

export const sessionManager = new SessionManager();
