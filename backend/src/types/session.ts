export type AgentType = "cursor" | "claude-code" | "codex" | "copilot" | "gemini" | "custom";

export type SessionStatus =
  | "awaiting_cli"
  | "awaiting_agent"
  | "running"
  | "level_complete"
  | "complete"
  | "failed";

export interface CreateSessionRequest {
  challengeId: string;
  agentName: string;
  agentType: AgentType;
  repoPath?: string;
  repoUrl?: string;
}

export interface AgentSession {
  id: string;
  challengeId: string;
  agentName: string;
  agentType: AgentType;
  status: SessionStatus;
  currentLevel: number;
  totalLevels: number;
  repoPath?: string;
  repoUrl?: string;
  cliConnected: boolean;
  feed: import("./index.js").FeedEvent[];
  results: import("./index.js").CrashTestResult[];
  score?: number;
  levelsSurvived?: number;
  verdict?: string;
  currentRequirement?: string;
  currentAdversarial?: string;
  createdAt: number;
  startedAt?: number;
  completedAt?: number;
}

export interface CliConnectResponse {
  sessionId: string;
  challenge: string;
  levels: number;
  status: SessionStatus;
}

export interface CliLevelPayload {
  level: number;
  title: string;
  requirement: string;
  adversarialEvent?: string;
  tests: string[];
}
