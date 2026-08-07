export type Severity = "critical" | "warning" | "notice";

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
  icon: string;
  category: ChallengeCategory;
  difficulty: number;
  levels: number;
  skills: string[];
  estimatedTime: string;
  description: string;
  baseRequirement: string;
  levelDetails: ChallengeLevel[];
}

export type ChallengeCategory =
  | "iOS"
  | "Web"
  | "Backend"
  | "Algorithms"
  | "Databases"
  | "DevOps"
  | "Security"
  | "Distributed Systems"
  | "Data Processing";

export interface Agent {
  id: string;
  name: string;
  model: string;
  provider: string;
}

export interface Scorecard {
  correctness: number;
  robustness: number;
  architecture: number;
  recovery: number;
  security: number;
  testing: number;
  adaptability: number;
}

export interface TestCoverage {
  happyPath: number;
  edgeCases: number;
  concurrency: number;
  recovery: number;
  security: number;
}

export interface ArchitectureCheck {
  label: string;
  status: "pass" | "warning" | "fail";
}

export interface Hallucination {
  claim: string;
  reality: string;
  severity: Severity;
}

export interface FailureAnalysis {
  id: number;
  title: string;
  severity: Severity;
  agentBehavior: string;
  expectedBehavior: string;
  agentCode: string;
  recommendedCode: string;
  description: string;
}

export interface Badge {
  id: string;
  icon: string;
  name: string;
  description: string;
  earned: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  agent: string;
  model: string;
  score: number;
  levelsSurvived: string;
  recovery: number;
  hallucination: number;
  tests: number;
  challenge?: string;
  language?: string;
  framework?: string;
  difficulty?: number;
}

export interface CrashTestReport {
  id: string;
  agent: Agent;
  challenge: Challenge;
  score: number;
  levelsSurvived: number;
  totalLevels: number;
  verdict: string;
  scorecard: Scorecard;
  testCoverage: TestCoverage;
  architecture: ArchitectureCheck[];
  projectTree: string;
  hallucinations: Hallucination[];
  hallucinationRate: number;
  failures: FailureAnalysis[];
  badges: Badge[];
  criticalFailures: number;
  warnings: number;
  testsFailed: number;
  testsPassed: number;
  results: CrashTestResult[];
}

export interface FeedEvent {
  id: string;
  timestamp: number;
  type: "info" | "success" | "warning" | "error" | "critical" | "level";
  message: string;
  level?: number;
}

export interface AgentActivity {
  step: string;
  status: "pending" | "running" | "done" | "failed";
}

export interface DemoState {
  currentLevel: number;
  status: "idle" | "running" | "complete";
  feed: FeedEvent[];
  activities: AgentActivity[];
  systemStatus: { label: string; status: "pass" | "warning" | "fail" }[];
}

export interface CustomChallenge {
  name: string;
  baseRequirement: string;
  levels: string[];
  adversarialEvents: string;
  expectedBehaviors: string;
  scoringRules: string;
}

export interface ComparisonData {
  agent1: { name: string; scorecard: Scorecard; hallucinationRate: number; levelsSurvived: string };
  agent2: { name: string; scorecard: Scorecard; hallucinationRate: number; levelsSurvived: string };
  winner: string;
  headline: string;
}
