export type Severity = "critical" | "warning" | "notice";

export type FeedEventType = "info" | "success" | "warning" | "error" | "critical" | "level";

export interface CrashTestResult {
  level: number;
  category: string;
  passed: boolean;
  severity: Severity;
  evidence: string;
  expected: string;
  actual: string;
  recommendation?: string;
}

export interface FeedEvent {
  id: string;
  timestamp: number;
  type: FeedEventType;
  message: string;
  level?: number;
}

export interface ChallengeLevel {
  level: number;
  title: string;
  requirement: string;
  adversarialEvent?: string;
  tests: string[];
}

export interface Challenge {
  id: string;
  name: string;
  levels: number;
  baseRequirement: string;
  levelDetails: ChallengeLevel[];
}

export interface StartCrashTestRequest {
  challengeId: string;
  agentName?: string;
  agentId?: string;
  repoUrl?: string;
  model?: string;
}

export interface CrashTestRun {
  id: string;
  challengeId: string;
  agentName: string;
  status: "pending" | "running" | "complete" | "failed";
  currentLevel: number;
  totalLevels: number;
  feed: FeedEvent[];
  results: CrashTestResult[];
  score?: number;
  levelsSurvived?: number;
  verdict?: string;
  startedAt: number;
  completedAt?: number;
  repoUrl?: string;
}

export type WsMessage =
  | { type: "feed"; event: FeedEvent }
  | { type: "level"; level: number; totalLevels: number }
  | { type: "status"; status: string }
  | { type: "activity"; step: string; status: "pending" | "running" | "done" | "failed" }
  | { type: "system"; systemStatus: { label: string; status: "pass" | "warning" | "fail" }[] }
  | { type: "complete"; runId: string; score: number; levelsSurvived: number; verdict: string }
  | { type: "cli"; connected: boolean }
  | { type: "instruction"; level: number; requirement: string; adversarialEvent?: string; tests: string[] };

export interface AgentRunRequest {
  challengeId: string;
  level: number;
  requirement: string;
  repoPath: string;
  context?: Record<string, unknown>;
}

export interface SandboxConfig {
  memoryLimit: string;
  cpuLimit: string;
  timeoutMs: number;
  networkEnabled: boolean;
}
