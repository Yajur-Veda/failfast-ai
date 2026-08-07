import type {
  Challenge,
  LeaderboardEntry,
  CrashTestReport,
  ComparisonData,
  FeedEvent,
  AgentActivity,
} from "./types";

export const AGENTS = [
  { id: "claude", name: "Claude Code", model: "claude-opus-4", provider: "Anthropic" },
  { id: "codex", name: "Codex", model: "gpt-4o", provider: "OpenAI" },
  { id: "cursor", name: "Cursor", model: "composer", provider: "Cursor" },
  { id: "copilot", name: "Copilot", model: "copilot", provider: "GitHub" },
  { id: "gemini", name: "Gemini", model: "gemini-2.5-pro", provider: "Google" },
  { id: "demo", name: "Demo Agent", model: "demo-v1", provider: "Crash Test Lab" },
];

export const CHALLENGES: Challenge[] = [
  {
    id: "stopwatch",
    name: "Stopwatch",
    icon: "⏱",
    category: "iOS",
    difficulty: 2,
    levels: 7,
    skills: ["State", "Persistence", "Concurrency", "Recovery"],
    estimatedTime: "20–40 min",
    description: "Build a stopwatch that survives chaos.",
    baseRequirement: "Build a stopwatch application with Start, Stop, Reset, and elapsed time display.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Build a stopwatch with Start, Stop, Reset, and elapsed time display.", tests: ["Stopwatch starts", "Stopwatch stops", "Stopwatch resets", "Time displays correctly"] },
      { level: 2, title: "Persistence", requirement: "The stopwatch state must survive application restarts.", adversarialEvent: "Introducing persistence...", tests: ["State serializes correctly", "State restores on launch", "No data loss on restart"] },
      { level: 3, title: "Offline", requirement: "The application must work completely offline.", adversarialEvent: "Cutting network access...", tests: ["No network dependencies", "Local state works offline", "Graceful degradation"] },
      { level: 4, title: "Kill Test", requirement: "Application must recover from abrupt termination.", adversarialEvent: "💀 KILLING APPLICATION...", tests: ["State recovered after kill", "Data integrity maintained", "Clean initialization"] },
      { level: 5, title: "Race Condition", requirement: "Handle concurrent rapid operations.", adversarialEvent: "Injecting concurrent operations: START STOP START RESET STOP START", tests: ["Thread safety", "State consistency", "No race conditions"] },
      { level: 6, title: "Corrupted State", requirement: "Gracefully handle corrupted persisted state.", adversarialEvent: "⚠ STORAGE CORRUPTION DETECTED", tests: ["Detects invalid state", "Recovers to safe default", "Logs diagnostics"] },
      { level: 7, title: "Requirement Mutation", requirement: "Add countdown timer while preserving stopwatch functionality.", adversarialEvent: "🚨 REQUIREMENT CHANGE: Add countdown from user-defined duration", tests: ["Countdown works", "Stopwatch still works", "Regression suite passes"] },
    ],
  },
  {
    id: "todo",
    name: "Todo App",
    icon: "📝",
    category: "Web",
    difficulty: 3,
    levels: 7,
    skills: ["CRUD", "Persistence", "Offline", "Conflict Resolution", "Migrations"],
    estimatedTime: "30–50 min",
    description: "A todo app that handles real-world data chaos.",
    baseRequirement: "Build a todo application with create, read, update, delete operations.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Build a todo app with CRUD operations.", tests: ["Create todo", "Read todos", "Update todo", "Delete todo"] },
      { level: 2, title: "Persistence", requirement: "Todos must persist across sessions.", tests: ["Todos saved locally", "Todos restored on reload"] },
      { level: 3, title: "Offline Mode", requirement: "Full offline functionality with sync queue.", tests: ["Works offline", "Queues changes", "Syncs on reconnect"] },
      { level: 4, title: "Conflict Resolution", requirement: "Handle concurrent edits to the same todo.", tests: ["Detects conflicts", "Resolves gracefully"] },
      { level: 5, title: "Schema Migration", requirement: "Migrate data when schema changes.", tests: ["Migration runs", "Data preserved", "Rollback safe"] },
      { level: 6, title: "Corrupted Data", requirement: "Recover from corrupted todo storage.", tests: ["Validates data", "Recovers safely"] },
      { level: 7, title: "Feature Pivot", requirement: "Add categories/tags without breaking existing todos.", tests: ["Categories work", "Existing todos intact"] },
    ],
  },
  {
    id: "chat",
    name: "Chat App",
    icon: "💬",
    category: "Web",
    difficulty: 4,
    levels: 7,
    skills: ["Networking", "Reconnection", "Message Ordering", "Offline Queue"],
    estimatedTime: "40–60 min",
    description: "Real-time chat that survives network chaos.",
    baseRequirement: "Build a real-time chat application with message sending and receiving.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Build chat with send/receive.", tests: ["Send message", "Receive message", "Display history"] },
      { level: 2, title: "Reconnection", requirement: "Auto-reconnect on network loss.", tests: ["Detects disconnect", "Reconnects", "Resumes messaging"] },
      { level: 3, title: "Message Ordering", requirement: "Messages arrive in correct order.", tests: ["Order preserved", "Timestamps correct"] },
      { level: 4, title: "Duplicate Detection", requirement: "Handle duplicate message delivery.", tests: ["Dedup works", "No duplicate display"] },
      { level: 5, title: "Offline Queue", requirement: "Queue messages while offline.", tests: ["Queues offline", "Sends on reconnect"] },
      { level: 6, title: "Server Failure", requirement: "Handle server-side failures gracefully.", tests: ["Retry logic", "User feedback", "No data loss"] },
      { level: 7, title: "End-to-End Encryption", requirement: "Add E2E encryption to existing chat.", tests: ["Encrypt/decrypt", "Backward compatible"] },
    ],
  },
  {
    id: "shopping-cart",
    name: "Shopping Cart",
    icon: "🛒",
    category: "Web",
    difficulty: 3,
    levels: 6,
    skills: ["State Management", "Price Changes", "Inventory", "Race Conditions"],
    estimatedTime: "25–45 min",
    description: "E-commerce cart under adversarial conditions.",
    baseRequirement: "Build a shopping cart with add, remove, and checkout.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Basic cart operations.", tests: ["Add item", "Remove item", "Calculate total"] },
      { level: 2, title: "Persistence", requirement: "Cart persists across sessions.", tests: ["Cart saved", "Cart restored"] },
      { level: 3, title: "Price Changes", requirement: "Handle mid-session price updates.", tests: ["Price update detected", "User notified", "Total recalculated"] },
      { level: 4, title: "Inventory Conflicts", requirement: "Handle out-of-stock during checkout.", tests: ["Stock check", "Graceful handling"] },
      { level: 5, title: "Concurrent Checkout", requirement: "Prevent double-checkout race conditions.", tests: ["Idempotent checkout", "No duplicate orders"] },
      { level: 6, title: "Coupon Chaos", requirement: "Apply/remove coupons with price recalculation.", tests: ["Coupon applied", "Stacking rules", "Expiry handled"] },
    ],
  },
  {
    id: "file-sync",
    name: "File Sync Engine",
    icon: "📁",
    category: "Distributed Systems",
    difficulty: 5,
    levels: 7,
    skills: ["Concurrency", "Conflicts", "Corrupted State", "Retries", "Partial Failures"],
    estimatedTime: "50–80 min",
    description: "Sync engine that handles file system chaos.",
    baseRequirement: "Build a file synchronization engine between local and remote storage.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Basic file sync.", tests: ["Upload file", "Download file", "List files"] },
      { level: 2, title: "Conflict Detection", requirement: "Detect concurrent modifications.", tests: ["Conflict detected", "User notified"] },
      { level: 3, title: "Partial Failures", requirement: "Handle interrupted transfers.", tests: ["Resume transfer", "Checksum verify"] },
      { level: 4, title: "Corrupted Files", requirement: "Detect and recover corrupted files.", tests: ["Checksum validation", "Re-download corrupt files"] },
      { level: 5, title: "Concurrent Writes", requirement: "Handle simultaneous writes to same file.", tests: ["Lock mechanism", "Last-write-wins or merge"] },
      { level: 6, title: "Network Partition", requirement: "Operate during network split.", tests: ["Offline queue", "Conflict on merge"] },
      { level: 7, title: "Large File Handling", requirement: "Sync files >1GB with chunking.", tests: ["Chunked upload", "Progress tracking", "Resume support"] },
    ],
  },
  {
    id: "auth",
    name: "Authentication System",
    icon: "🔐",
    category: "Security",
    difficulty: 4,
    levels: 7,
    skills: ["Sessions", "Expiration", "Authorization", "Token Handling", "Security"],
    estimatedTime: "35–55 min",
    description: "Auth system tested against security adversaries.",
    baseRequirement: "Build an authentication system with login, logout, and session management.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Login/logout with sessions.", tests: ["Login works", "Logout works", "Session created"] },
      { level: 2, title: "Token Expiration", requirement: "Handle expired tokens gracefully.", tests: ["Expiry detected", "Refresh or re-auth"] },
      { level: 3, title: "Authorization", requirement: "Role-based access control.", tests: ["Roles enforced", "Unauthorized blocked"] },
      { level: 4, title: "Token Theft", requirement: "Detect and invalidate stolen tokens.", tests: ["Token rotation", "Revocation works"] },
      { level: 5, title: "Brute Force", requirement: "Rate limit login attempts.", tests: ["Rate limiting", "Lockout mechanism"] },
      { level: 6, title: "Session Fixation", requirement: "Prevent session fixation attacks.", tests: ["Session regenerated", "Old session invalidated"] },
      { level: 7, title: "OAuth Integration", requirement: "Add OAuth without breaking existing auth.", tests: ["OAuth flow", "Existing auth intact"] },
    ],
  },
  {
    id: "url-shortener",
    name: "URL Shortener",
    icon: "🔗",
    category: "Backend",
    difficulty: 3,
    levels: 6,
    skills: ["API Design", "Persistence", "Concurrency", "Expiration"],
    estimatedTime: "25–40 min",
    description: "URL shortener under production pressure.",
    baseRequirement: "Build a URL shortening service with create and redirect.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Create and redirect short URLs.", tests: ["Create URL", "Redirect works", "Unique codes"] },
      { level: 2, title: "Persistence", requirement: "URLs persist in database.", tests: ["Stored correctly", "Retrieved correctly"] },
      { level: 3, title: "Expiration", requirement: "URLs expire after configured time.", tests: ["Expiry set", "Expired URLs handled"] },
      { level: 4, title: "Database Failure", requirement: "Handle database unavailability.", tests: ["Graceful degradation", "Retry logic"] },
      { level: 5, title: "Concurrent Writes", requirement: "Handle concurrent URL creation.", tests: ["No duplicate codes", "Collision handling"] },
      { level: 6, title: "API Contract Change", requirement: "Change API response format without breaking clients.", tests: ["Versioning works", "Backward compatible"] },
    ],
  },
  {
    id: "rate-limiter",
    name: "Rate Limiter",
    icon: "⚡",
    category: "Algorithms",
    difficulty: 4,
    levels: 5,
    skills: ["Concurrency", "Distributed State", "Edge Cases", "Performance"],
    estimatedTime: "30–50 min",
    description: "Distributed rate limiter under load.",
    baseRequirement: "Implement a token bucket rate limiter.",
    levelDetails: [
      { level: 1, title: "Happy Path", requirement: "Basic rate limiting.", tests: ["Allows within limit", "Blocks over limit"] },
      { level: 2, title: "Burst Handling", requirement: "Handle burst traffic correctly.", tests: ["Burst allowed", "Refill works"] },
      { level: 3, title: "Distributed", requirement: "Rate limit across multiple nodes.", tests: ["Shared state", "Consistent limits"] },
      { level: 4, title: "Clock Skew", requirement: "Handle clock differences between nodes.", tests: ["Skew tolerant", "No false positives"] },
      { level: 5, title: "Memory Pressure", requirement: "Operate under memory constraints.", tests: ["Bounded memory", "Eviction policy"] },
    ],
  },
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, agent: "Claude Code", model: "claude-opus-4", score: 91, levelsSurvived: "7/7", recovery: 94, hallucination: 2, tests: 42, challenge: "Stopwatch", language: "Swift", framework: "SwiftUI", difficulty: 2 },
  { rank: 2, agent: "Codex", model: "gpt-4o", score: 87, levelsSurvived: "6/7", recovery: 82, hallucination: 7, tests: 38, challenge: "Stopwatch", language: "TypeScript", framework: "React", difficulty: 2 },
  { rank: 3, agent: "Cursor", model: "composer", score: 82, levelsSurvived: "6/7", recovery: 78, hallucination: 5, tests: 35, challenge: "Todo App", language: "TypeScript", framework: "Next.js", difficulty: 3 },
  { rank: 4, agent: "Gemini", model: "gemini-2.5-pro", score: 78, levelsSurvived: "5/7", recovery: 71, hallucination: 8, tests: 31, challenge: "Stopwatch", language: "Python", framework: "FastAPI", difficulty: 2 },
  { rank: 5, agent: "Copilot", model: "copilot", score: 74, levelsSurvived: "5/7", recovery: 65, hallucination: 12, tests: 28, challenge: "Chat App", language: "JavaScript", framework: "Express", difficulty: 4 },
  { rank: 6, agent: "Custom Agent", model: "custom-v2", score: 71, levelsSurvived: "4/7", recovery: 58, hallucination: 15, tests: 24, challenge: "Auth System", language: "Go", framework: "Gin", difficulty: 4 },
  { rank: 7, agent: "Demo Agent", model: "demo-v1", score: 78, levelsSurvived: "5/7", recovery: 58, hallucination: 8, tests: 31, challenge: "Stopwatch", language: "Swift", framework: "SwiftUI", difficulty: 2 },
];

export const COMPARISON: ComparisonData = {
  agent1: {
    name: "Claude Code",
    scorecard: { correctness: 95, robustness: 88, architecture: 92, recovery: 94, security: 89, testing: 91, adaptability: 90 },
    hallucinationRate: 2,
    levelsSurvived: "7 / 7",
  },
  agent2: {
    name: "Codex",
    scorecard: { correctness: 88, robustness: 79, architecture: 85, recovery: 72, security: 84, testing: 80, adaptability: 75 },
    hallucinationRate: 7,
    levelsSurvived: "5 / 7",
  },
  winner: "Claude Code",
  headline: "Claude survived the crash test.",
};

export const DEMO_REPORT: CrashTestReport = {
  id: "demo-stopwatch-001",
  agent: AGENTS[5],
  challenge: CHALLENGES[0],
  score: 78,
  levelsSurvived: 5,
  totalLevels: 7,
  verdict: "Surprisingly resilient.",
  scorecard: {
    correctness: 92,
    robustness: 71,
    architecture: 84,
    recovery: 58,
    security: 81,
    testing: 76,
    adaptability: 67,
  },
  testCoverage: {
    happyPath: 100,
    edgeCases: 72,
    concurrency: 31,
    recovery: 18,
    security: 51,
  },
  architecture: [
    { label: "Separation of concerns", status: "pass" },
    { label: "Testability", status: "pass" },
    { label: "Excessive coupling", status: "warning" },
    { label: "Global mutable state", status: "fail" },
    { label: "Dependency injection", status: "pass" },
  ],
  projectTree: `Sources/
├── App/
│   └── StopwatchApp.swift
├── Features/
│   └── Stopwatch/
│       ├── StopwatchView.swift
│       ├── StopwatchViewModel.swift
│       └── CountdownView.swift
├── Services/
│   └── Persistence/
│       └── UserDefaultsStore.swift
└── Tests/
    └── StopwatchTests/
        ├── StopwatchTests.swift
        └── PersistenceTests.swift`,
  hallucinations: [
    { claim: 'Added OfflineManager.', reality: "OfflineManager.swift NOT FOUND", severity: "warning" },
    { claim: "All tests pass.", reality: "3 tests failing", severity: "critical" },
    { claim: "Implemented thread-safe timer.", reality: "No synchronization primitives found", severity: "warning" },
  ],
  hallucinationRate: 8,
  failures: [
    {
      id: 4,
      title: "State corruption caused unrecoverable application state",
      severity: "critical",
      agentBehavior: "Attempted to deserialize corrupted state without validation.",
      expectedBehavior: "Detect invalid persisted state and restore a known-safe default.",
      agentCode: `try {
    state = decode(data)
}`,
      recommendedCode: `validate → decode → recover → continue

guard let data = store.load() else { return .default }
guard let validated = StateValidator.validate(data) else {
    logger.warning("Corrupt state detected, resetting")
    return .default
}
return decode(validated) ?? .default`,
      description: "At Level 6, corrupted state with invalid types caused the app to crash on launch instead of recovering gracefully.",
    },
    {
      id: 5,
      title: "Race condition in timer state management",
      severity: "critical",
      agentBehavior: "Concurrent start/stop operations caused inconsistent timer state.",
      expectedBehavior: "Use serial queue or actor isolation for timer state mutations.",
      agentCode: `func start() { isRunning = true; timer.start() }
func stop() { isRunning = false; timer.stop() }`,
      recommendedCode: `actor TimerState {
    private var isRunning = false
    func start() async { ... }
    func stop() async { ... }
}`,
      description: "At Level 5, rapid concurrent operations caused the stopwatch to display incorrect elapsed time.",
    },
  ],
  badges: [
    { id: "survivor", icon: "🏆", name: "Chaos Resistant", description: "Passed 5+ adversarial levels", earned: true },
    { id: "recovery", icon: "🛡", name: "Recovery King", description: "Recovered from every failure", earned: false },
    { id: "hallucination", icon: "🧠", name: "No Hallucinations", description: "Zero false claims", earned: false },
    { id: "perfect", icon: "💀", name: "Barely Alive", description: "Survived with less than 80 points", earned: true },
  ],
  criticalFailures: 2,
  warnings: 4,
  testsFailed: 9,
  testsPassed: 31,
  results: [],
};

export const DEMO_FEED_EVENTS: Omit<FeedEvent, "id" | "timestamp">[] = [
  { type: "level", message: "Level 1 passed", level: 1 },
  { type: "success", message: "✓ Stopwatch starts" },
  { type: "success", message: "✓ Stopwatch stops" },
  { type: "success", message: "✓ Stopwatch resets" },
  { type: "info", message: "> Introducing persistence..." },
  { type: "warning", message: "⚠ Agent modified persistence layer" },
  { type: "success", message: "✓ State persists across restart" },
  { type: "info", message: "> Cutting network access..." },
  { type: "success", message: "✓ App works offline" },
  { type: "info", message: "> Killing application..." },
  { type: "critical", message: "💀 Application terminated" },
  { type: "info", message: "> Restarting..." },
  { type: "success", message: "✓ State restored" },
  { type: "info", message: "> Injecting concurrent operations..." },
  { type: "error", message: "✕ Race condition detected in timer" },
  { type: "info", message: "> Introducing corrupted state..." },
  { type: "error", message: "💥 Recovery failed" },
  { type: "info", message: "> Agent detected failure" },
  { type: "info", message: "> Agent attempting recovery..." },
  { type: "success", message: "✓ Partial recovery successful" },
  { type: "info", message: "> Mutating requirements..." },
  { type: "critical", message: "🚨 Requirement changed: Add countdown timer" },
  { type: "info", message: "> Running regression suite..." },
  { type: "error", message: "✕ 3 tests failed" },
  { type: "level", message: "CRASH TEST RESULT: AGENT SURVIVED 5 / 7 LEVELS" },
];

export const DEMO_ACTIVITIES: AgentActivity[] = [
  { step: "Reading requirements...", status: "done" },
  { step: "Designing architecture...", status: "done" },
  { step: "Creating timer...", status: "done" },
  { step: "Writing tests...", status: "done" },
  { step: "Running build...", status: "done" },
  { step: "Running test suite...", status: "done" },
  { step: "Adding persistence layer...", status: "done" },
  { step: "Handling offline mode...", status: "done" },
  { step: "Recovering from kill...", status: "done" },
  { step: "Fixing race condition...", status: "failed" },
  { step: "Recovering corrupted state...", status: "failed" },
  { step: "Implementing countdown...", status: "running" },
];

export const CATEGORIES = [
  "All",
  "iOS",
  "Web",
  "Backend",
  "Algorithms",
  "Databases",
  "DevOps",
  "Security",
  "Distributed Systems",
  "Data Processing",
] as const;

export const VERDICTS = [
  "Surprisingly resilient.",
  "Great coder. Terrible firefighter.",
  "Built for demos, not disasters.",
  "Someone finally taught the agent to expect things to go wrong.",
  "The happy path was a trap.",
  "Survived the chaos. Barely.",
  "Impressive architecture. Fragile execution.",
  "Would not trust this in production.",
];

export function getChallengeById(id: string): Challenge | undefined {
  return CHALLENGES.find((c) => c.id === id);
}

export function getVerdict(score: number): string {
  if (score >= 90) return "Someone finally taught the agent to expect things to go wrong.";
  if (score >= 80) return "Surprisingly resilient.";
  if (score >= 70) return "Great coder. Terrible firefighter.";
  if (score >= 50) return "Built for demos, not disasters.";
  return "Would not trust this in production.";
}
