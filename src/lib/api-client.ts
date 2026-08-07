import type { FeedEvent, AgentActivity } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export type AgentType = "cursor" | "claude-code" | "codex" | "copilot" | "gemini" | "custom";

export interface CreateSessionResponse {
  sessionId: string;
  status: string;
  monitorUrl: string;
  cliCommand: string;
  wsUrl: string;
}

export interface AgentSessionResponse {
  id: string;
  challengeId: string;
  agentName: string;
  agentType: AgentType;
  status: string;
  currentLevel: number;
  totalLevels: number;
  cliConnected: boolean;
  feed: FeedEvent[];
  score?: number;
  levelsSurvived?: number;
  verdict?: string;
  currentRequirement?: string;
}

export type LiveWsMessage =
  | { type: "connected"; runId: string }
  | { type: "feed"; event: FeedEvent }
  | { type: "level"; level: number; totalLevels: number }
  | { type: "status"; status: string }
  | { type: "activity"; step: string; status: AgentActivity["status"] }
  | { type: "system"; systemStatus: { label: string; status: "pass" | "warning" | "fail" }[] }
  | { type: "complete"; runId: string; score: number; levelsSurvived: number; verdict: string }
  | { type: "cli"; connected: boolean }
  | { type: "instruction"; level: number; requirement: string; adversarialEvent?: string; tests: string[] };

export function getApiUrl(): string {
  return API_URL;
}

export function getWsUrl(sessionId: string): string {
  const base = API_URL.replace(/^http/, "ws");
  return `${base}/ws?runId=${sessionId}`;
}

export async function checkApiHealth(): Promise<boolean> {
  if (typeof window !== "undefined" && window.location.hostname.includes("github.io")) {
    return false;
  }
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(`${API_URL}/api/health`, { signal: controller.signal });
    clearTimeout(timeoutId);
    return res.ok;
  } catch {
    return false;
  }
}

export async function createSession(params: {
  challengeId: string;
  agentName: string;
  agentType: AgentType;
  repoPath?: string;
  repoUrl?: string;
}): Promise<CreateSessionResponse> {
  const res = await fetch(`${API_URL}/api/sessions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string }).error || "Failed to create session");
  }
  return res.json();
}

export async function getSession(sessionId: string): Promise<AgentSessionResponse> {
  const res = await fetch(`${API_URL}/api/sessions/${sessionId}`);
  if (!res.ok) throw new Error("Session not found");
  return res.json();
}

export function connectSessionWs(
  sessionId: string,
  onMessage: (msg: LiveWsMessage) => void
): WebSocket {
  const ws = new WebSocket(getWsUrl(sessionId));
  ws.onmessage = (event) => {
    try {
      onMessage(JSON.parse(event.data) as LiveWsMessage);
    } catch {
      // ignore
    }
  };
  return ws;
}

// Legacy crash test API (demo/auto mode)
export async function startCrashTest(params: {
  challengeId: string;
  agentName?: string;
  repoUrl?: string;
}): Promise<{ runId: string }> {
  const res = await fetch(`${API_URL}/api/crash-tests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error("Failed to start crash test");
  return res.json();
}

export async function getCrashTestRun(runId: string) {
  const res = await fetch(`${API_URL}/api/crash-tests/${runId}`);
  if (!res.ok) throw new Error("Run not found");
  return res.json();
}

export function connectCrashTestWs(
  runId: string,
  onMessage: (msg: LiveWsMessage) => void
): WebSocket {
  return connectSessionWs(runId, onMessage);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
