import { Router } from "express";
import { getChallenge } from "../data/challenges.js";
import { crashTestRunner } from "../services/crash-test-runner.js";
import { sandboxService } from "../services/sandbox.js";
import type { StartCrashTestRequest } from "../types/index.js";

export const crashTestRouter = Router();

crashTestRouter.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "ai-agent-crash-test-api" });
});

crashTestRouter.get("/challenges", (_req, res) => {
  res.json({
    challenges: ["stopwatch", "todo", "chat"],
  });
});

crashTestRouter.post("/crash-tests", async (req, res) => {
  try {
    const body = req.body as StartCrashTestRequest;
    if (!body.challengeId) {
      res.status(400).json({ error: "challengeId is required" });
      return;
    }

    const run = await crashTestRunner.start(body);
    res.status(201).json({
      runId: run.id,
      status: run.status,
      wsUrl: `/ws?runId=${run.id}`,
    });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to start crash test" });
  }
});

crashTestRouter.get("/crash-tests", (_req, res) => {
  res.json({ runs: crashTestRunner.listRuns() });
});

crashTestRouter.get("/crash-tests/:id", (req, res) => {
  const run = crashTestRunner.getRun(req.params.id);
  if (!run) {
    res.status(404).json({ error: "Run not found" });
    return;
  }
  res.json(run);
});

crashTestRouter.get("/sandbox/status", async (_req, res) => {
  const dockerAvailable = await sandboxService.isDockerAvailable();
  res.json({
    dockerAvailable,
    mode: dockerAvailable ? "docker" : "local-stub",
  });
});
