import { Router } from "express";
import { sessionManager } from "../services/session-manager.js";
import type { CreateSessionRequest } from "../types/session.js";

export const sessionsRouter = Router();

sessionsRouter.post("/sessions", (req, res) => {
  try {
    const body = req.body as CreateSessionRequest;
    if (!body.challengeId || !body.agentName || !body.agentType) {
      res.status(400).json({ error: "challengeId, agentName, and agentType are required" });
      return;
    }

    const session = sessionManager.create(body);
    const apiUrl = process.env.PUBLIC_API_URL || `http://localhost:${process.env.PORT || 4000}`;

    res.status(201).json({
      sessionId: session.id,
      status: session.status,
      monitorUrl: `/monitor/?session=${session.id}`,
      cliCommand: `npx failfast-ai connect --session ${session.id} --api ${apiUrl}`,
      wsUrl: `/ws?runId=${session.id}`,
    });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to create session" });
  }
});

sessionsRouter.get("/sessions", (_req, res) => {
  res.json({ sessions: sessionManager.list() });
});

sessionsRouter.get("/sessions/:id", (req, res) => {
  const session = sessionManager.get(req.params.id);
  if (!session) {
    res.status(404).json({ error: "Session not found" });
    return;
  }
  res.json(session);
});

sessionsRouter.post("/sessions/:id/connect", async (req, res) => {
  try {
    const session = await sessionManager.connectCli(req.params.id);
    res.json({ connected: true, session });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Connect failed" });
  }
});

sessionsRouter.post("/sessions/:id/start", async (req, res) => {
  try {
    const session = sessionManager.get(req.params.id);
    if (!session) {
      res.status(404).json({ error: "Session not found" });
      return;
    }
    if (!session.cliConnected) {
      res.status(400).json({ error: "CLI not connected" });
      return;
    }
    // Start async
    sessionManager.startSession(req.params.id).catch((err) => {
      console.error(`Session ${req.params.id} failed:`, err);
    });
    res.json({ started: true });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Start failed" });
  }
});

sessionsRouter.get("/sessions/:id/level", (req, res) => {
  const level = sessionManager.getCurrentLevel(req.params.id);
  if (!level) {
    res.status(404).json({ error: "No active level" });
    return;
  }
  res.json(level);
});

sessionsRouter.post("/sessions/:id/agent-done", (req, res) => {
  try {
    const { notes } = (req.body ?? {}) as { notes?: string };
    sessionManager.signalAgentDone(req.params.id, notes);
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed" });
  }
});

sessionsRouter.post("/sessions/:id/activity", (req, res) => {
  try {
    const { message } = (req.body ?? {}) as { message?: string };
    if (!message) {
      res.status(400).json({ error: "message required" });
      return;
    }
    sessionManager.postAgentActivity(req.params.id, message);
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed" });
  }
});
