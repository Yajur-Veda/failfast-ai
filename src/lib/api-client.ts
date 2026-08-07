import type { FeedEvent, AgentActivity } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export interface StartRunResponse {
  runId: string;
  status: string;
  wsUrl: string;
}

export interface CrashTestRunResponse {
  id: string;
  challengeId: string;
  agentName: string;
  status: string;
  currentLevel: number;
  totalLevels: number;
  feed: FeedEvent[];
  score?: number;
  levelsSurvived?: number;
  verdict?: string;
}

export type LiveWsMessage =
  | { type: "connected"; runId: string }
  | { type: "feed"; event: FeedEvent }
  | { type: "level"; level: number; totalLevels: number }
  | { type: "status"; status: string }
  | { type: "activity"; step: string; status: AgentActivity["status"] }
  | { type: "system"; systemStatus: { label: string; status: "pass" | "warning" | "fail" }[] }
  | { type: "complete"; runId: string; score: number; levelsSurvived: number; verdict: string };

export function getApiUrl(): string {
  return API_URL;
}

export function getWsUrl(runId: string): string {
  const base = API_URL.replace(/^http/, "ws");
  return `${base}/ws?runId=${runId}`;
}

export async function checkApiHealth(): Promise<boolean> {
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

export async function startCrashTest(params: {
  challengeId: string;
  agentName?: string;
  repoUrl?: string;
  model?: string;
}): Promise<StartRunResponse> {
  const res = await fetch(`${API_URL}/api/crash-tests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to start crash test");
  }

  return res.json();
}

export async function getCrashTestRun(runId: string): Promise<CrashTestRunResponse> {
  const res = await fetch(`${API_URL}/api/crash-tests/${runId}`);
  if (!res.ok) throw new Error("Run not found");
  return res.json();
}

export async function getSandboxStatus(): Promise<{ dockerAvailable: boolean; mode: string }> {
  const res = await fetch(`${API_URL}/api/sandbox/status`);
  if (!res.ok) throw new Error("Sandbox status unavailable");
  return res.json();
}

export function connectCrashTestWs(
  runId: string,
  onMessage: (msg: LiveWsMessage) => void,
  onError?: (err: Event) => void
): WebSocket {
  const ws = new WebSocket(getWsUrl(runId));

  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data) as LiveWsMessage;
      onMessage(msg);
    } catch {
      // ignore malformed messages
    }
  };

  ws.onerror = (err) => onError?.(err);

  return ws;
}
